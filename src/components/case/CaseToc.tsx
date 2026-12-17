"use client";

import { useEffect, useRef, useState } from "react";

interface CaseTocProps {
  title: string;
  items: { id: string; label: string }[];
}

/**
 * Sommaire collant (desktop large) + barre de progression de lecture.
 * La section en cours est surlignée (IntersectionObserver), sans écouteur de défilement lourd.
 */
export function CaseToc({ title, items }: CaseTocProps) {
  const [active, setActive] = useState(items[0]?.id ?? "");
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -65% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [items]);

  useEffect(() => {
    const bar = barRef.current;
    const article = bar?.closest(".cs");
    if (!bar || !article) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = article.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const progress = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;
      bar.style.transform = `scaleX(${progress})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <>
      <div className="cs-progress" aria-hidden="true">
        <div ref={barRef} className="cs-progress__bar" />
      </div>
      <nav className="cs-toc" aria-label={title}>
        <p className="cs-toc__title">{title}</p>
        <ol className="cs-toc__list" role="list">
          {items.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`} className="cs-toc__link" aria-current={active === item.id ? "location" : undefined}>
                {item.label}
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
