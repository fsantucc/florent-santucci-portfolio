"use client";

import { useEffect, useRef, useState } from "react";

interface LiveSiteProps {
  url: string;
  poster: React.ReactNode;
  labels: { title: string; badge: string; load: string; open: string; hint: string; external: string };
  /** Format réduit (bande NextLine de l'accueil). */
  compact?: boolean;
  /** true : chargement automatique à l'approche (souris). false : toujours au clic. */
  autoLoad?: boolean;
}

/**
 * Le vrai site, défilable, dans une fenêtre de navigateur.
 * - Souris (desktop) : chargé automatiquement quand la fenêtre approche de l'écran.
 * - Tactile : chargé au toucher, pour ne pas piéger le défilement du doigt.
 * Tant que l'iframe n'est pas prête, la reconstitution statique sert d'affiche.
 * Prérequis : nextline.ch doit autoriser l'affichage dans florentsantucci.ch
 * (en-tête Content-Security-Policy « frame-ancestors » — voir README).
 */
export function LiveSite({ url, poster, labels, compact = false, autoLoad = true }: LiveSiteProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const host = url.replace(/^https?:\/\//, "").replace(/\/$/, "");

  useEffect(() => {
    const el = ref.current;
    if (!el || !autoLoad || !window.matchMedia("(pointer: fine)").matches) return;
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
  }, [autoLoad]);

  return (
    <div ref={ref} className={`live${compact ? " live--compact" : ""}`}>
      <div className="live__bar">
        <span className="live__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="live__url">
          <span className="live__badge" data-on={loaded}>
            {labels.badge}
          </span>
          {host}
        </span>
        <a href={url} target="_blank" rel="noopener" className="live__open">
          {labels.open} ↗<span className="sr-only"> ({labels.external})</span>
        </a>
      </div>
      <div className="live__viewport">
        <div className="live__poster pv" aria-hidden={active} data-hidden={loaded}>
          <div className="pv__inner">{poster}</div>
        </div>
        {!active && (
          <button type="button" className="live__load btn" onClick={() => setActive(true)}>
            {labels.load} <span className="btn__arrow" aria-hidden="true">→</span>
          </button>
        )}
        {active && (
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
      <p className="live__hint">{labels.hint}</p>
    </div>
  );
}
