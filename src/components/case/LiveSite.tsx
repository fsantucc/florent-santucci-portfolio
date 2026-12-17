"use client";

import { useRef, useState } from "react";

export interface LiveSiteLabels {
  title: string;
  /** Pastille quand le vrai site est chargé. */
  badge: string;
  /** Pastille quand la fenêtre montre la capture. */
  badgeStatic: string;
  load: string;
  open: string;
  /** Sous la fenêtre, une fois le vrai site chargé. */
  hint: string;
  /** Sous la fenêtre, avant le chargement (le bouton est disponible). */
  hintPoster: string;
  /** Sous la fenêtre, quand le site refuse l'iframe : seulement la capture. */
  hintStatic: string;
  external: string;
}

interface LiveSiteProps {
  url: string;
  /** Capture du site, affichée tant que le vrai site n'est pas demandé. */
  poster: React.ReactNode;
  labels: LiveSiteLabels;
  /** page : grande fenêtre (étude de cas) · card : vignette (accueil, page Projets). */
  variant?: "page" | "card";
  /**
   * true : le site accepte d'être affiché ici (vérifié côté serveur, lib/embeddable.ts) ;
   * le bouton « Explorer le site en direct » le charge dans une iframe.
   * false : la fenêtre montre seulement la capture, avec le lien « Ouvrir ».
   */
  embed?: boolean;
  /**
   * Dans un bloc masqué aux lecteurs d'écran (aperçu de la page Projets) :
   * la fenêtre reste utilisable à la souris, mais n'ajoute aucun arrêt au clavier.
   */
  decorative?: boolean;
}

/**
 * Une fenêtre de navigateur sur nextline.ch.
 * Par défaut, une capture datée : rien n'est chargé depuis nextline.ch tant que le
 * visiteur ne le demande pas (pas de connexion à un site tiers à son insu, page plus légère).
 * Le bouton charge le vrai site dans une iframe, qu'on fait ensuite défiler.
 */
export function LiveSite({ url, poster, labels, variant = "page", embed = false, decorative = false }: LiveSiteProps) {
  const [active, setActive] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const focusOnLoad = useRef(false);
  const host = url.replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/$/, "");
  const tab = decorative ? -1 : undefined;
  const live = embed && loaded;

  return (
    <div className={`live live--${variant}`}>
      <div className="live__bar">
        <span className="live__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="live__url">
          <span className="live__badge" data-on={live || undefined}>
            {live ? labels.badge : labels.badgeStatic}
          </span>
          {host}
        </span>
        <a href={url} target="_blank" rel="noopener" className="live__open" tabIndex={tab}>
          {labels.open} ↗<span className="sr-only"> ({labels.external})</span>
        </a>
      </div>
      <div className="live__viewport">
        <div className="live__poster" data-hidden={live}>
          {poster}
        </div>
        {embed && !active && (
          <button
            type="button"
            className="live__load btn"
            tabIndex={tab}
            onClick={(event) => {
              // Au clavier, le focus suit le contenu : il passe dans le site une fois chargé.
              focusOnLoad.current = event.detail === 0;
              setActive(true);
            }}
          >
            {labels.load} <span className="btn__arrow" aria-hidden="true">→</span>
          </button>
        )}
        {embed && active && (
          <iframe
            ref={frameRef}
            src={url}
            title={labels.title}
            className="live__frame"
            data-loaded={loaded}
            tabIndex={tab}
            referrerPolicy="strict-origin-when-cross-origin"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
            onLoad={() => {
              setLoaded(true);
              if (focusOnLoad.current) frameRef.current?.focus();
            }}
          />
        )}
      </div>
      <p className="live__hint" aria-live="polite">
        {live ? labels.hint : embed ? labels.hintPoster : labels.hintStatic}
      </p>
    </div>
  );
}
