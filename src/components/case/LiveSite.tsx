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

interface LiveSiteProps {
  url: string;
  /** Reconstitution du site : affichée tout de suite, et défilable. */
  poster: React.ReactNode;
  labels: {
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
  };
  /** Format réduit (bande NextLine de l'accueil). */
  compact?: boolean;
  /**
   * true : le vrai site est chargé dans une iframe (il l'autorise : vérifié côté
   * serveur, voir lib/embeddable.ts). false : l'aperçu défilable le remplace.
   */
  embed?: boolean;
  /** Avec embed : chargement automatique à l'approche (souris) ; sinon au clic. */
  autoLoad?: boolean;
}

/**
 * Une fenêtre de navigateur sur nextline.ch, à faire défiler.
 * - Sans iframe (embed = false) : la reconstitution de la page défile dans la fenêtre.
 *   Souris : défilement direct. Tactile : un toucher libère le défilement, pour ne pas
 *   piéger le défilement de la page (re-verrouillé quand la fenêtre quitte l'écran).
 * - Avec iframe : la reconstitution sert d'affiche (et reste défilable) jusqu'au
 *   chargement du vrai site ; souris = chargement automatique, tactile = au toucher.
 */
export function LiveSite({ url, poster, labels, compact = false, embed = false, autoLoad = true }: LiveSiteProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const coarse = useCoarsePointer();
  const locked = !embed && coarse && !unlocked;
  const posterRef = useRef<HTMLDivElement>(null);
  const host = url.replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/$/, "");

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
    <div ref={ref} className={`live${compact ? " live--compact" : ""}`}>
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
        <a href={url} target="_blank" rel="noopener" className="live__open">
          {labels.open} ↗<span className="sr-only"> ({labels.external})</span>
        </a>
      </div>
      <div className="live__viewport">
        {/* Région défilable au clavier : la page reconstituée est décorative (aria-hidden) */}
        <div
          ref={posterRef}
          className="live__poster pv"
          data-hidden={embed && loaded}
          data-locked={locked}
          role="region"
          aria-label={labels.title}
          tabIndex={embed && loaded ? -1 : 0}
        >
          <div className="pv__inner">{poster}</div>
        </div>
        {!embed && locked && (
          <button
            type="button"
            className="live__load btn"
            onClick={() => {
              setUnlocked(true);
              posterRef.current?.focus({ preventScroll: true });
            }}
          >
            {labels.scroll} <span className="btn__arrow" aria-hidden="true">↕</span>
          </button>
        )}
        {embed && !active && (
          <button type="button" className="live__load btn" onClick={() => setActive(true)}>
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
