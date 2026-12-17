import Link from "next/link";
import type { Dictionary } from "@/content/dictionaries";
import { CurrentYear } from "@/components/ui/CurrentYear";
import { FitText } from "@/components/ui/FitText";
import { site } from "@/content/site";
import type { Locale } from "@/lib/i18n";
import { href, type RouteKey } from "@/lib/routes";

interface FooterProps {
  locale: Locale;
  t: Dictionary;
}

const pages: Extract<RouteKey, keyof Dictionary["nav"]>[] = ["work", "about", "expertise", "playground", "contact"];

export function Footer({ locale, t }: FooterProps) {
  const external = <span className="sr-only"> ({t.common.external})</span>;
  return (
    <footer className="footer night on-night">
      <div className="container">
        <div className="grid footer__cols">
          <div className="footer__col footer__col--intro">
            <p className="footer__title">Florent Santucci</p>
            <p className="muted">{t.footer.colophon}</p>
          </div>
          <div className="footer__col">
            <p className="footer__title">{t.footer.index}</p>
            <ul className="footer__list" role="list">
              {pages.map((key) => (
                <li key={key}>
                  <Link href={href(locale, key)}>{t.nav[key]}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer__col">
            <p className="footer__title">{t.contactPage.elsewhere}</p>
            <ul className="footer__list" role="list">
              <li>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
              <li>
                <a href={site.nextline} target="_blank" rel="noopener">
                  nextline.ch ↗{external}
                </a>
              </li>
              {site.social.linkedin && (
                <li>
                  <a href={site.social.linkedin} target="_blank" rel="noopener me">
                    LinkedIn ↗{external}
                  </a>
                </li>
              )}
              {site.social.github && (
                <li>
                  <a href={site.social.github} target="_blank" rel="noopener me">
                    GitHub ↗{external}
                  </a>
                </li>
              )}
            </ul>
          </div>
          <div className="footer__col footer__col--legal">
            <p className="footer__title">{t.footer.information}</p>
            <ul className="footer__list" role="list">
              <li>
                <Link href={href(locale, "legal")}>{t.footer.legal}</Link>
              </li>
              <li>
                <Link href={href(locale, "privacy")}>{t.footer.privacy}</Link>
              </li>
              <li>
                <Link href={href(locale, "accessibility")}>{t.footer.accessibility}</Link>
              </li>
            </ul>
          </div>
        </div>
        <span className="footer__wordmark" aria-hidden="true">
          <FitText>Florent Santucci</FitText>
        </span>
        <div className="footer__bottom">
          <span>
            © <CurrentYear /> {site.name}. {t.footer.rights}
          </span>
          {/* Astuce clavier : masquée sur écran tactile (layout.css) */}
          <span className="footer__hint" aria-hidden="true">
            {t.footer.hint}
          </span>
          <span>{site.region[locale]}</span>
        </div>
      </div>
    </footer>
  );
}
