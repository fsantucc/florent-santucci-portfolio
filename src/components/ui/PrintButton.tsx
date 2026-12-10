"use client";

/**
 * Ouvre la boîte d'impression du navigateur, qui permet aussi
 * « Enregistrer au format PDF ». La mise en page imprimée est
 * définie dans styles/cv.css (@media print).
 */
export function PrintButton({ label, className = "btn" }: { label: string; className?: string }) {
  return (
    <button type="button" className={className} onClick={() => window.print()}>
      {label} <span className="btn__arrow btn__arrow--down" aria-hidden="true">↓</span>
    </button>
  );
}
