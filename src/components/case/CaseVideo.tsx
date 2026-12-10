"use client";

import { useEffect, useRef, useState } from "react";

interface CaseVideoProps {
  src: string;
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
 * - Muette, en boucle, lancée seulement quand elle est à l'écran ;
 * - jamais lancée toute seule si l'utilisateur préfère réduire les animations ;
 * - un bouton Pause / Lecture toujours visible (WCAG 2.2.2).
 */
export function CaseVideo({ src, poster, width, height, title, caption, labels }: CaseVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) userPaused.current = true;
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
        <button type="button" className="cv__toggle" onClick={toggle} aria-pressed={!playing}>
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
          preload="metadata"
          aria-label={title}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        >
          <source src={src} type="video/mp4" />
        </video>
      </div>
      {caption && <figcaption className="cv__caption">{caption}</figcaption>}
    </figure>
  );
}
