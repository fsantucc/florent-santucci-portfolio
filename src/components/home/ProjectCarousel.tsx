"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { StatusTag } from "@/components/ui/StatusTag";
import type { ProjectStatus } from "@/content/types";

export interface CarouselSlide {
  slug: string;
  href: string;
  /** « 01 » … « 06 » */
  index: string;
  title: string;
  category: string;
  summary: string;
  designation: string;
  status: ProjectStatus;
  /** Fond du visuel (couleur du projet). */
  bg: string;
  /** Hauteur / largeur de la vignette : elle est réduite pour tenir entière dans le cadre. */
  ratio: number;
  /** Vignette du projet, rendue côté serveur (décorative). */
  visual: React.ReactNode;
}

export interface CarouselLabels {
  name: string;
  role: string;
  slide: string;
  /** « {n} sur {total} » */
  of: string;
  hint: string;
  pause: string;
  play: string;
  previous: string;
  next: string;
  goTo: string;
  readCase: string;
  drag: string;
  open: string;
}

/** Temps passé sur chaque projet quand le carrousel défile seul (doit suivre --pc-dur dans home.css). */
const DURATION_MS = 6500;

const REDUCE = "(prefers-reduced-motion: reduce)";
const subscribeReduce = (cb: () => void) => {
  const mq = window.matchMedia(REDUCE);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const getReduce = () => window.matchMedia(REDUCE).matches;
const getReduceOnServer = () => false;

/** Raisons de suspendre le défilement automatique (il reprend quand plus aucune ne tient). */
type Hold = "hover" | "focus" | "press" | "hidden" | "away";
const NO_HOLD: Record<Hold, boolean> = { hover: false, focus: false, press: false, hidden: false, away: true };

/**
 * Carrousel des projets de l'accueil.
 * - Défilement natif (scroll-snap) : le glissé au doigt est celui du navigateur, fluide partout.
 * - À la souris : on attrape la piste et on la tire ; un clic sur un projet voisin l'amène au centre.
 * - Défile seul toutes les 6,5 s ; s'arrête au survol, au focus clavier, pendant un glissé,
 *   hors écran et onglet masqué. Bouton Pause permanent (WCAG 2.2.2), et rien d'automatique
 *   si le système demande moins d'animations.
 * - Le minuteur est l'animation de la jauge active : sa fin (animationend) passe au projet suivant,
 *   et sa mise en pause CSS suspend exactement le temps restant.
 */
export function ProjectCarousel({ slides, labels }: { slides: CarouselSlide[]; labels: CarouselLabels }) {
  const total = slides.length;
  const reduce = useSyncExternalStore(subscribeReduce, getReduce, getReduceOnServer);

  const [index, setIndex] = useState(0);
  /** null : réglage par défaut (défile, sauf mouvement réduit) ; true/false : choix du visiteur. */
  const [choice, setChoice] = useState<boolean | null>(null);
  const [holds, setHolds] = useState<Record<Hold, boolean>>(NO_HOLD);
  const [dragging, setDragging] = useState(false);
  /** Le carrousel a été vu une fois : petit élan qui montre qu'il se tire. */
  const [seen, setSeen] = useState(false);

  const playing = choice ?? !reduce;
  const running = playing && !Object.values(holds).some(Boolean);

  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cursorRef = useRef<HTMLDivElement>(null);
  const indexRef = useRef(0);
  /** Projet visé par un défilement programmé : on ne suit pas les positions intermédiaires. */
  const target = useRef<number | null>(null);
  const idle = useRef(0);
  const drag = useRef<{ x: number; left: number; start: number; moved: boolean } | null>(null);
  const swallowClick = useRef(false);
  /** Dernière position de la souris sur la piste (pour la bulle, quand le projet change sous elle). */
  const pointer = useRef<{ x: number; y: number } | null>(null);

  const hold = useCallback((key: Hold, on: boolean) => {
    setHolds((h) => (h[key] === on ? h : { ...h, [key]: on }));
  }, []);

  const select = useCallback((i: number) => {
    indexRef.current = i;
    setIndex((prev) => (prev === i ? prev : i));
  }, []);

  /** Position de défilement qui aligne le projet i sur la colonne de gauche du site. */
  const offsetOf = (i: number) => {
    const first = slideRefs.current[0];
    const el = slideRefs.current[i];
    if (!first || !el) return 0;
    return el.getBoundingClientRect().left - first.getBoundingClientRect().left;
  };

  const nearest = () => {
    const x = trackRef.current?.scrollLeft ?? 0;
    let best = 0;
    let dist = Infinity;
    for (let i = 0; i < total; i++) {
      const d = Math.abs(offsetOf(i) - x);
      if (d < dist) {
        dist = d;
        best = i;
      }
    }
    return best;
  };

  /** La bulle dit « Ouvrir » sur le projet affiché, « Glisser » ailleurs. */
  const refreshCursor = () => {
    const cursor = cursorRef.current;
    const pt = pointer.current;
    if (!cursor || !pt) return;
    const slide = document.elementFromPoint(pt.x, pt.y)?.closest<HTMLElement>("[data-slide]");
    cursor.dataset.mode = slide && Number(slide.dataset.slide) === indexRef.current && !drag.current?.moved ? "open" : "drag";
  };

  /** Fin d'un défilement (plus aucun événement depuis un instant) : on se recale sur la position réelle. */
  const settle = () => {
    idle.current = 0;
    if (drag.current) return;
    target.current = null;
    setDragging(false);
    select(nearest());
    refreshCursor();
  };

  const armSettle = (delay = 140) => {
    window.clearTimeout(idle.current);
    idle.current = window.setTimeout(settle, delay);
  };

  const goTo = (i: number, focus = false) => {
    const track = trackRef.current;
    if (!track) return;
    const next = ((i % total) + total) % total;
    target.current = next;
    select(next);
    track.scrollTo({ left: offsetOf(next), behavior: reduce ? "auto" : "smooth" });
    // Si la piste est déjà au bon endroit, aucun événement scroll n'arrivera : on se recale quand même.
    armSettle(320);
    refreshCursor();
    if (focus) slideRefs.current[next]?.querySelector<HTMLElement>("a")?.focus({ preventScroll: true });
  };

  const onScroll = () => {
    armSettle();
    refreshCursor();
    if (target.current !== null || drag.current) return;
    select(nearest());
  };

  // Suspensions qui viennent de l'extérieur : carrousel hors écran, onglet masqué.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        const visible = !!entry && entry.isIntersecting;
        hold("away", !visible);
        if (visible) setSeen(true);
      },
      { threshold: 0.35 },
    );
    io.observe(root);
    const onVisibility = () => hold("hidden", document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.clearTimeout(idle.current);
    };
  }, [hold]);

  // Le doigt relâché hors du carrousel termine aussi la pression (et le glissé à la souris).
  useEffect(() => {
    const release = () => hold("press", false);
    window.addEventListener("pointerup", release);
    window.addEventListener("touchend", release);
    window.addEventListener("touchcancel", release);
    return () => {
      window.removeEventListener("pointerup", release);
      window.removeEventListener("touchend", release);
      window.removeEventListener("touchcancel", release);
    };
  }, [hold]);

  /* --- Glissé à la souris (le tactile utilise le défilement natif) --------------------------- */

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    hold("press", true);
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const track = trackRef.current;
    if (!track) return;
    drag.current = { x: e.clientX, left: track.scrollLeft, start: indexRef.current, moved: false };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    moveCursor(e);
    const d = drag.current;
    const track = trackRef.current;
    if (!d || !track) return;
    const dx = e.clientX - d.x;
    if (!d.moved) {
      if (Math.abs(dx) < 6) return;
      d.moved = true;
      track.setPointerCapture(e.pointerId);
      setDragging(true);
    }
    track.scrollLeft = d.left - dx;
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    drag.current = null;
    if (!d || !d.moved) return;
    // Le clic qui suit un glissé n'ouvre pas le projet sous le curseur.
    swallowClick.current = true;
    window.setTimeout(() => (swallowClick.current = false), 0);
    const dx = e.clientX - d.x;
    let i = nearest();
    if (i === d.start && Math.abs(dx) > 40) i = Math.min(total - 1, Math.max(0, d.start + (dx < 0 ? 1 : -1)));
    goTo(i);
  };

  /* --- Bulle qui suit la souris : « Glisser » sur la piste, « Ouvrir » sur le projet actif ----- */

  const moveCursor = (e: React.PointerEvent) => {
    const cursor = cursorRef.current;
    const root = rootRef.current;
    if (!cursor || !root || e.pointerType !== "mouse") return;
    const r = root.getBoundingClientRect();
    cursor.style.transform = `translate3d(${e.clientX - r.left}px, ${e.clientY - r.top}px, 0)`;
    pointer.current = { x: e.clientX, y: e.clientY };
    refreshCursor();
  };

  const showCursor = (e: React.PointerEvent, on: boolean) => {
    if (e.pointerType !== "mouse") return;
    rootRef.current?.classList.toggle("is-pointing", on);
    if (on) moveCursor(e);
    else pointer.current = null;
  };

  /* --- Clavier ---------------------------------------------------------------------------------- */

  const onTrackKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    goTo(indexRef.current + (e.key === "ArrowRight" ? 1 : -1), true);
  };

  const ofLabel = (n: number) => labels.of.replace("{n}", String(n)).replace("{total}", String(total));
  const pad = (n: number) => String(n).padStart(2, "0");
  const current = slides[index];

  return (
    <div
      ref={rootRef}
      className={`pc${dragging ? " is-dragging" : ""}${seen && !reduce ? " is-seen" : ""}`}
      role="group"
      aria-roledescription={labels.role}
      aria-label={labels.name}
      data-playing={playing}
      data-running={running}
      style={{ "--pc-dur": `${DURATION_MS}ms` } as React.CSSProperties}
      onPointerEnter={(e) => e.pointerType === "mouse" && hold("hover", true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && hold("hover", false)}
      onTouchStart={() => hold("press", true)}
      onFocus={(e) => {
        if (e.target.matches(":focus-visible")) hold("focus", true);
      }}
      onBlur={(e) => {
        if (!rootRef.current?.contains(e.relatedTarget as Node | null)) hold("focus", false);
      }}
    >
      {/* Barre du haut : invitation à glisser, pause, compteur, flèches. La pause vient en premier au clavier. */}
      <div className="container pc__bar">
        <p className="pc__hint">
          <span className="pc__hint-icon" aria-hidden="true">
            <i />
          </span>
          {labels.hint}
        </p>
        <div className="pc__buttons">
          <button
            type="button"
            className="pc__btn pc__btn--play"
            onClick={() => setChoice(!playing)}
            aria-label={playing ? labels.pause : labels.play}
          >
            {playing ? (
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <rect x="4" y="3" width="2.6" height="10" />
                <rect x="9.4" y="3" width="2.6" height="10" />
              </svg>
            ) : (
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M5 3l8 5-8 5z" />
              </svg>
            )}
          </button>
          <p className="pc__count" aria-hidden="true">
            <span className="pc__count-now">{pad(index + 1)}</span>
            <span className="pc__count-sep">/</span>
            {pad(total)}
          </p>
          <button type="button" className="pc__btn pc__btn--prev" onClick={() => goTo(indexRef.current - 1)} aria-label={labels.previous}>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M13 8H3.5M7.5 3.5L3 8l4.5 4.5" />
            </svg>
          </button>
          <button type="button" className="pc__btn pc__btn--next" onClick={() => goTo(indexRef.current + 1)} aria-label={labels.next}>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M3 8h9.5M8.5 3.5L13 8l-4.5 4.5" />
            </svg>
          </button>
        </div>
      </div>

      {/* La piste : pleine largeur, le projet suivant dépasse à droite (on voit qu'il y a une suite). */}
      <div
        ref={trackRef}
        className="pc__track"
        onScroll={onScroll}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerEnter={(e) => showCursor(e, true)}
        onPointerLeave={(e) => showCursor(e, false)}
        onClickCapture={(e) => {
          if (!swallowClick.current) return;
          e.preventDefault();
          e.stopPropagation();
        }}
        onDragStart={(e) => e.preventDefault()}
        onKeyDown={onTrackKeyDown}
      >
        <div className="pc__rail">
          {slides.map((s, i) => (
            <div
              key={s.slug}
              ref={(el) => {
                slideRefs.current[i] = el;
              }}
              className={`pc__slide${i === index ? " is-active" : ""}`}
              role="group"
              aria-roledescription={labels.slide}
              aria-label={ofLabel(i + 1)}
              data-slide={i}
            >
              <Link
                href={s.href}
                className="pc__link"
                draggable={false}
                onFocus={(e) => {
                  // Focus au clavier (Tab) : le projet vient au premier plan. Le focus donné par un clic
                  // de souris est ignoré ici, sinon le clic suivant ouvrirait le projet au lieu de l'amener.
                  if (i !== indexRef.current && e.currentTarget.matches(":focus-visible")) goTo(i);
                }}
                onClick={(e) => {
                  // Clic (souris, doigt) sur un projet voisin : on l'amène d'abord au premier plan.
                  // Entrée au clavier (detail = 0) : ouvre toujours l'étude de cas.
                  if (i !== indexRef.current && e.detail > 0) {
                    e.preventDefault();
                    goTo(i);
                  }
                }}
              >
                <div className="pc__visual" style={{ background: s.bg, "--pc-r": s.ratio } as React.CSSProperties}>
                  {s.visual}
                  <span className="pc__badge">
                    <StatusTag status={s.status} label={s.designation} />
                  </span>
                </div>
                <div className="pc__body">
                  <div className="pc__head">
                    <p className="pc__kicker">
                      <span className="pc__num">{s.index}</span>
                      {s.category}
                    </p>
                    <h3 className="pc__title">{s.title}</h3>
                  </div>
                  <div className="pc__side">
                    <p className="pc__summary">{s.summary}</p>
                    <span className="pc__cta">
                      {labels.readCase} <span aria-hidden="true">→</span>
                    </span>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* Jauges : une par projet ; celle du projet affiché se remplit pendant qu'il est montré. */}
      <div className="container">
        <ol className="pc__segs" role="list">
          {slides.map((s, i) => (
            <li key={s.slug}>
              <button
                type="button"
                className={`pc__seg${i === index ? " is-active" : ""}${i < index ? " is-past" : ""}`}
                aria-current={i === index ? "true" : undefined}
                onClick={() => goTo(i)}
              >
                <span className="pc__seg-text">
                  <span className="sr-only">{labels.goTo} </span>
                  <span className="pc__seg-num">{s.index}</span> <span className="pc__seg-title">{s.title}</span>
                </span>
                <span className="pc__seg-line" aria-hidden="true">
                  <span
                    className="pc__fill"
                    onAnimationEnd={(e) => {
                      if (e.animationName === "pc-fill" && i === indexRef.current) goTo(i + 1);
                    }}
                  />
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>

      {/* Annonce du projet affiché, seulement quand le carrousel ne défile pas tout seul. */}
      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {current && (!playing || holds.focus) ? `${ofLabel(index + 1)}, ${current.title}` : ""}
      </p>

      {/* Bulle décorative qui suit la souris sur la piste (pointeurs fins uniquement). */}
      <div ref={cursorRef} className="pc__cursor" aria-hidden="true" data-mode="drag">
        <span className="pc__cursor-dot">
          <span className="pc__cursor-label pc__cursor-label--drag">
            <span className="pc__cursor-arrow">←</span>
            {labels.drag}
            <span className="pc__cursor-arrow">→</span>
          </span>
          <span className="pc__cursor-label pc__cursor-label--open">{labels.open} ↗</span>
        </span>
      </div>
    </div>
  );
}
