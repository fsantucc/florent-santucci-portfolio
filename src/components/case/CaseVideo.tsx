"use client";

import { useEffect, useRef, useState } from "react";

interface CaseVideoProps {
  src: string;
  /** Version allégée pour les petits écrans (≤ 700 px). */
  mobileSrc?: string;
  poster: string;
  width: number;
  height: number;
  title: string;
  /** Légende sous la vidéo (étude de cas) ; absente sur la carte de l'accueil. */
  caption?: string;
  labels: { play: string; pause: string; badge: string };
}

/**
 * Une vraie vidéo du projet (ici : la bande-annonce de PyCraft, capturée dans le jeu).
 * - Muette, en boucle, lancée seulement quand elle est à l'écran, rien n'est téléchargé avant ;
 * - jamais lancée toute seule si l'utilisateur préfère réduire les animations
 *   ou a activé l'économiseur de données ;
 * - une version plus légère sur petit écran ;
 * - un bouton Pause / Lecture toujours visible (WCAG 2.2.2), dont le libellé suit l'état.
 */
export function CaseVideo({ src, mobileSrc, poster, width, height, title, caption, labels }: CaseVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
    if (reduced || saveData) userPaused.current = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting && !userPaused.current) video.play().catch(() => undefined);
        else if (!entry?.isIntersecting) video.pause();
      },
      { threshold: 0.35 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    if (video.paused) {
      userPaused.current = false;
      video.play().catch(() => undefined);
    } else {
      userPaused.current = true;
      video.pause();
    }
  };

  return (
    <figure className="cv">
      <div className="cv__bar">
        <span className="cv__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="cv__title">
          <span className="cv__badge" data-on={playing}>
            {labels.badge}
          </span>
          {title}
        </span>
        <button type="button" className="cv__toggle" onClick={toggle}>
          {playing ? labels.pause : labels.play}
        </button>
      </div>
      <div className="cv__frame">
        <video
          ref={ref}
          className="cv__video"
          width={width}
          height={height}
          poster={poster}
          muted
          loop
          playsInline
          preload="none"
          aria-label={title}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        >
          {mobileSrc && <source src={mobileSrc} type="video/mp4" media="(max-width: 700px)" />}
          <source src={src} type="video/mp4" />
        </video>
      </div>
      {caption && <figcaption className="cv__caption">{caption}</figcaption>}
    </figure>
  );
}
