"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/content/dictionaries";
import { site } from "@/content/site";
import { LOCALE_COOKIE, otherLocale, type Locale } from "@/lib/i18n";
import { href, switchLocalePath, type RouteKey } from "@/lib/routes";

type NavKey = Extract<RouteKey, "home" | "work" | "about" | "expertise" | "playground" | "contact">;
const primary: NavKey[] = ["work", "about", "expertise", "playground", "contact"];
const menuKeys: NavKey[] = ["home", ...primary];

interface NavProps {
  locale: Locale;
  t: Dictionary["nav"];
  /** « ouvre un nouvel onglet », pour les liens externes. */
  external: string;
}

export function Nav({ locale, t, external }: NavProps) {
  const pathname = usePathname() ?? `/${locale}`;
  // Le menu est « ouvert pour une URL » : naviguer le ferme sans effet ni setState.
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === pathname;
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const target = otherLocale(locale);
  const switchHref = switchLocalePath(pathname, target);

  // Fond au défilement + masquage quand on descend, réapparition quand on remonte
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setHidden(y > 480 && y > last + 4);
      if (y < last - 4) setHidden(false);
      last = y;
    };
    const first = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(first);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const close = useCallback(() => {
    setOpenAt(null);
    toggleRef.current?.focus();
  }, []);

  // Menu ouvert : verrouillage du défilement, Échap, piège de focus
  useEffect(() => {
    if (!open) return;
    const menu = menuRef.current;
    const focusables = () =>
      Array.from(menu?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ?? []);
    focusables()[1]?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key !== "Tab") return;
      const items = focusables();
      const first = items[0];
      const last = items[items.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  const rememberLocale = () => {
    document.cookie = `${LOCALE_COOKIE}=${target}; path=/; max-age=31536000; samesite=lax`;
  };

  const isCurrent = (key: NavKey) => {
    const base = href(locale, key);
    return pathname === base || pathname.startsWith(`${base}/`);
  };

  return (
    <>
      <header className="nav" data-scrolled={scrolled || open} data-hidden={hidden && !open}>
        <div className="container nav__inner">
          <Link href={href(locale, "home")} className="nav__brand" aria-label={`${site.name} — ${t.home}`}>
            <span className="nav__brand-mark" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            Florent Santucci
          </Link>

          <nav aria-label={t.primary}>
            <ul className="nav__links">
              {primary.map((key) => (
                <li key={key}>
                  <Link
                    href={href(locale, key)}
                    className="nav__link"
                    aria-current={isCurrent(key) ? "page" : undefined}
                  >
                    {t[key]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="nav__tools">
            <Link
              href={switchHref}
              hrefLang={target}
              lang={target}
              className="lang-switch"
              onClick={rememberLocale}
              // Le nom accessible contient le texte visible (WCAG 2.5.3) : « FR / EN — Read this page in English »
              aria-label={`${t.current} / ${t.switchShort} — ${t.switchLabel}`}
            >
              <span className="lang-switch__current" aria-hidden="true">
                {t.current}
              </span>
              <span className="lang-switch__sep" aria-hidden="true">
                /
              </span>
              <span className="lang-switch__other" aria-hidden="true">
                {t.switchShort}
              </span>
            </Link>
            <a href={site.nextline} className="nav__cta" target="_blank" rel="noopener">
              {t.nextline} <span aria-hidden="true">↗</span>
              <span className="sr-only"> ({external})</span>
            </a>
            <button
              ref={toggleRef}
              type="button"
              className="nav__toggle"
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => setOpenAt(open ? null : pathname)}
            >
              <span className="nav__toggle-bars" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              {open ? t.close : t.menu}
            </button>
          </div>
        </div>
      </header>

      <div
        id="site-menu"
        ref={menuRef}
        className="menu"
        data-open={open}
        role="dialog"
        aria-modal="true"
        aria-label={t.menu}
        inert={!open}
      >
        <button type="button" className="menu__close" onClick={close}>
          {t.close}
        </button>
        <ul className="menu__list">
          {menuKeys.map((key, i) => (
            <li key={key} className="menu__item">
              <Link
                href={href(locale, key)}
                className="menu__link"
                style={{ "--i": i } as React.CSSProperties}
                aria-current={(key === "home" ? pathname === `/${locale}` : isCurrent(key)) ? "page" : undefined}
                onClick={() => setOpenAt(null)}
              >
                {t[key]}
                <span className="menu__index">{String(i).padStart(2, "0")}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="menu__footer">
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={site.nextline} target="_blank" rel="noopener">
            nextline.ch ↗<span className="sr-only"> ({external})</span>
          </a>
          <Link href={switchHref} hrefLang={target} lang={target} onClick={rememberLocale}>
            {t.switchLabel}
          </Link>
        </div>
      </div>
    </>
  );
}
