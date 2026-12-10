"use client";

import { useLayoutEffect, useRef } from "react";

/**
 * Ajuste la taille d'une ligne pour qu'elle occupe exactement la largeur
 * de son conteneur — quelle que soit la police réellement chargée.
 * Le CSS fournit une estimation (pas de saut visible), le JS l'affine.
 */
export function FitText({ children, className }: { children: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    const parent = el?.parentElement;
    if (!el || !parent) return;

    const fit = () => {
      if (el.offsetParent === null) return; // masqué (display: none)
      el.style.fontSize = "";
      const target = parent.clientWidth;
      const current = el.scrollWidth;
      if (!target || !current) return;
      const size = parseFloat(getComputedStyle(el).fontSize);
      el.style.fontSize = `${Math.floor(size * (target / current) * 100) / 100}px`;
    };

    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(parent);
    document.fonts?.ready.then(fit).catch(() => {});
    return () => ro.disconnect();
  }, [children]);

  return (
    <span ref={ref} className={`fit ${className ?? ""}`}>
      {children}
    </span>
  );
}

/**
 * Réduit la taille d'un titre seulement si un mot insécable dépasse
 * (ex. « EXPERTISE » sur un petit écran). Sinon, le CSS décide.
 */
export function ShrinkToFit({ children }: { children: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => {
      el.style.fontSize = "";
      const overflow = el.scrollWidth - el.clientWidth;
      if (overflow > 1) {
        const size = parseFloat(getComputedStyle(el).fontSize);
        el.style.fontSize = `${Math.floor(size * (el.clientWidth / el.scrollWidth) * 100) / 100}px`;
      }
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    document.fonts?.ready.then(fit).catch(() => {});
    return () => ro.disconnect();
  }, [children]);

  return <span ref={ref}>{children}</span>;
}
