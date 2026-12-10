"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

/** Écran tactile (pointeur grossier) ; false côté serveur. */
function subscribePointer(onChange: () => void) {
  const query = window.matchMedia("(pointer: coarse)");
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function useCoarsePointer() {
  return useSyncExternalStore(
    subscribePointer,
    () => window.matchMedia("(pointer: coarse)").matches,
    () => false,
  );
}

export interface LiveSiteLabels {
  title: string;
  badge: string;
  badgeStatic: string;
  load: string;
  /** Tactile : bouton qui libère le défilement de la fenêtre. */
  scroll: string;
  open: string;
  hint: string;
  hintStatic: string;
  external: string;
}

interface LiveSiteProps {
  url: string;
  /** Aperçu du site : affiché tout de suite, et défilable. */
  poster: React.ReactNode;
  labels: LiveSiteLabels;
  /**
   * page : grande fenêtre (étude de cas) · compact : bande NextLine de l'accueil ·
   * card : vignette de projet (carte de l'accueil, page Projets).
   */
  variant?: "page" | "compact" | "card";
  /**
   * true : le vrai site est chargé dans une iframe (il l'autorise : vérifié côté
   * serveur, voir lib/embeddable.ts). false : l'aperçu défilable le remplace.
   */
  embed?: boolean;
  /** Avec embed : chargement automatique à l'approche (souris) ; sinon au clic. */
  autoLoad?: boolean;
  /**
   * Dans un bloc masqué aux lecteurs d'écran (aperçu de la page Projets) :
   * la fenêtre reste utilisable à la souris, mais n'ajoute aucun arrêt au clavier.
   */
  decorative?: boolean;
}

/**
 * Une fenêtre de navigateur sur nextline.ch, à faire défiler.
 * - Avec iframe (embed) : le vrai site. L'aperçu s'affiche jusqu'au chargement ;
 *   souris = chargement automatique à l'approche, tactile = au toucher.
 * - Sans iframe : l'aperçu de la page défile dans la fenêtre. Souris : défilement
 *   direct. Tactile : un toucher libère le défilement, pour ne pas piéger celui de
 *   la page (re-verrouillé quand la fenêtre quitte l'écran).
 */
export function LiveSite({
  url,
  poster,
  labels,
  variant = "page",
  embed = false,
  autoLoad = true,
  decorative = false,
}: LiveSiteProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const coarse = useCoarsePointer();
  const locked = !embed && coarse && !unlocked;
  const posterRef = useRef<HTMLDivElement>(null);
  const host = url.replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/$/, "");
  const tab = decorative ? -1 : undefined;

  // Tactile : la fenêtre se re-verrouille dès qu'elle quitte l'écran
  useEffect(() => {
    const el = ref.current;
    if (!el || !unlocked) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry && !entry.isIntersecting) setUnlocked(false);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [unlocked]);

  // Souris : le vrai site se charge quand la fenêtre approche de l'écran
  useEffect(() => {
    const el = ref.current;
    if (!embed || !el || !autoLoad || !window.matchMedia("(pointer: fine)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setActive(true);
          io.disconnect();
        }
      },
      { rootMargin: "400px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [embed, autoLoad]);

  return (
    <div ref={ref} className={`live live--${variant}`}>
      <div className="live__bar">
        <span className="live__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="live__url">
          <span className="live__badge" data-on={embed ? loaded : undefined}>
            {embed ? labels.badge : labels.badgeStatic}
          </span>
          {host}
        </span>
        <a href={url} target="_blank" rel="noopener" className="live__open" tabIndex={tab}>
          {labels.open} ↗<span className="sr-only"> ({labels.external})</span>
        </a>
      </div>
      <div className="live__viewport">
        {/* Région défilable au clavier : la page de l'aperçu est décorative (aria-hidden) */}
        <div
          ref={posterRef}
          className="live__poster pv"
          data-hidden={embed && loaded}
          data-locked={locked}
          role={decorative ? undefined : "region"}
          aria-label={decorative ? undefined : labels.title}
          tabIndex={decorative || (embed && loaded) ? -1 : 0}
        >
          <div className="pv__inner">{poster}</div>
        </div>
        {!embed && locked && (
          <button
            type="button"
            className="live__load btn"
            tabIndex={tab}
            onClick={() => {
              setUnlocked(true);
              posterRef.current?.focus({ preventScroll: true });
            }}
          >
            {labels.scroll} <span className="btn__arrow" aria-hidden="true">↕</span>
          </button>
        )}
        {embed && !active && (
          <button type="button" className="live__load btn" tabIndex={tab} onClick={() => setActive(true)}>
            {labels.load} <span className="btn__arrow" aria-hidden="true">→</span>
          </button>
        )}
        {embed && active && (
          <iframe
            src={url}
            title={labels.title}
            className="live__frame"
            data-loaded={loaded}
            loading="lazy"
            tabIndex={tab}
            referrerPolicy="strict-origin-when-cross-origin"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
            onLoad={() => setLoaded(true)}
          />
        )}
      </div>
      <p className="live__hint">{embed ? labels.hint : labels.hintStatic}</p>
    </div>
  );
}
