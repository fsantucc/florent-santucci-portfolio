"use client";

import { useState } from "react";

/**
 * Bouton Pause / Lecture d'une animation en boucle (bandeau des certifications).
 * Il pose data-paused="true" sur l'élément ciblé ; le CSS met l'animation en pause.
 * Le libellé change avec l'état (pas d'aria-pressed : « Pause » pressé serait ambigu).
 */
export function MotionToggle({
  target,
  pause,
  play,
  className,
}: {
  /** id de l'élément qui porte l'animation */
  target: string;
  pause: string;
  play: string;
  className?: string;
}) {
  const [paused, setPaused] = useState(false);
  return (
    <button
      type="button"
      className={className}
      aria-controls={target}
      onClick={() => {
        const next = !paused;
        setPaused(next);
        document.getElementById(target)?.setAttribute("data-paused", String(next));
      }}
    >
      <span aria-hidden="true">{paused ? "▶" : "❚❚"}</span> {paused ? play : pause}
    </button>
  );
}
