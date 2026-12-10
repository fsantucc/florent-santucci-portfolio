import { getDictionary } from "@/content/dictionaries";
import type { Locale } from "@/lib/i18n";
import { Footer } from "./Footer";
import { MotionEffects } from "./MotionEffects";
import { Nav } from "./Nav";

interface SiteShellProps {
  locale: Locale;
  cvAvailable: boolean;
  children: React.ReactNode;
}

/** Structure commune à toutes les pages (utilisée par le layout et par le harnais de prévisualisation). */
export function SiteShell({ locale, cvAvailable, children }: SiteShellProps) {
  const t = getDictionary(locale);
  return (
    <>
      <a href="#main" className="skip-link">
        {t.nav.skip}
      </a>
      <Nav locale={locale} t={t.nav} cvAvailable={cvAvailable} />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <Footer locale={locale} t={t} />
      <MotionEffects />
    </>
  );
}

/** Script inline exécuté avant le rendu : active les apparitions si le mouvement est autorisé. */
export const motionFlagScript = `try{if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.setAttribute('data-motion','')}}catch(e){}`;
