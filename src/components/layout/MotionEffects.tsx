"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/**
 * Effets globaux légers, sans bibliothèque :
 *  1. apparition des éléments [data-reveal] au défilement (IntersectionObserver) ;
 *  2. easter egg — taper « sort » n'importe où trie une rangée de barres.
 */
export function MotionEffects() {
  const pathname = usePathname();
  const [egg, setEgg] = useState(0);

  useEffect(() => {
    const root = document.documentElement;
    if (!root.hasAttribute("data-motion")) return;
    // Le script a pris le relais : le filet de sécurité CSS (2,5 s) ne s'applique plus.
    root.setAttribute("data-motion", "ready");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    document.querySelectorAll("[data-reveal]:not(.is-in)").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    let buffer = "";
    const onKey = (event: KeyboardEvent) => {
      const el = event.target as HTMLElement | null;
      if (el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))) return;
      if (event.key.length !== 1) return;
      buffer = (buffer + event.key.toLowerCase()).slice(-4);
      if (buffer === "sort") {
        buffer = "";
        window.dispatchEvent(new CustomEvent("fs:sort"));
        setEgg((n) => n + 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return egg > 0 ? <SortEgg key={egg} /> : null;
}

function SortEgg() {
  const count = 40;
  const [values, setValues] = useState(() => shuffled(count));
  const [done, setDone] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const arr = [...values];
    const steps: number[][] = [];
    for (let i = 1; i < arr.length; i++) {
      for (let j = i; j > 0 && arr[j - 1]! > arr[j]!; j--) {
        [arr[j - 1], arr[j]] = [arr[j]!, arr[j - 1]!];
        steps.push([...arr]);
      }
    }
    let k = 0;
    // Mouvement réduit : résultat final directement (planifié, pas de setState synchrone dans l'effet)
    const instant = reduce
      ? window.setTimeout(() => {
          setValues(arr);
          setDone(true);
        }, 0)
      : undefined;
    const timer = reduce
      ? undefined
      : window.setInterval(() => {
          const next = steps[k++];
          if (next) setValues(next);
          else {
            window.clearInterval(timer);
            setDone(true);
          }
        }, 8);
    const hide = window.setTimeout(() => setGone(true), reduce ? 1800 : 5200);
    return () => {
      window.clearInterval(timer);
      window.clearTimeout(instant);
      window.clearTimeout(hide);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (gone) return null;
  return (
    <div className="egg" role="status" aria-live="polite">
      <div className="egg__bars" aria-hidden="true">
        {values.map((v, i) => (
          <i key={i} style={{ height: `${(v / count) * 100}%` }} />
        ))}
      </div>
      <span className="egg__text">{done ? "insertion sort — done ✓" : "insertion sort…"}</span>
    </div>
  );
}

function shuffled(n: number) {
  const a = Array.from({ length: n }, (_, i) => i + 1);
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j]!, a[i]!];
  }
  return a;
}
