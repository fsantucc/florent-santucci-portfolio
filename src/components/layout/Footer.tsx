import Link from "next/link";
import type { Dictionary } from "@/content/dictionaries";
import { FitText } from "@/components/ui/FitText";
import { site } from "@/content/site";
import type { Locale } from "@/lib/i18n";
import { href, type RouteKey } from "@/lib/routes";

interface FooterProps {
  locale: Locale;
  t: Dictionary;
}

const pages: RouteKey[] = ["work", "about", "expertise", "playground", "cv", "contact"];
/** Année du build (site statique) — calculée hors rendu. */
const year = new Date().getFullYear();

export function Footer({ locale, t }: FooterProps) {
  return (
    <footer className="footer night on-night">
      <div className="container">
        <div className="grid footer__cols">
          <div className="footer__col footer__col--intro">
            <p className="footer__title">Florent Santucci</p>
            <p className="muted">{t.footer.colophon}</p>
          </div>
          <div className="footer__col">
            <p className="footer__title">Index</p>
            <ul className="footer__list" role="list">
              {pages.map((key) => (
                <li key={key}>
                  <Link href={href(locale, key)}>{t.nav[key as keyof Dictionary["nav"]]}</Link>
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
                  nextline.ch ↗<span className="sr-only"> ({t.common.external})</span>
                </a>
              </li>
              {site.social.linkedin && (
                <li>
                  <a href={site.social.linkedin} target="_blank" rel="noopener me">
                    LinkedIn ↗
                  </a>
                </li>
              )}
              {site.social.github && (
                <li>
                  <a href={site.social.github} target="_blank" rel="noopener me">
                    GitHub ↗
                  </a>
                </li>
              )}
            </ul>
          </div>
          <div className="footer__col footer__col--legal">
            <p className="footer__title">{locale === "fr" ? "Informations" : "Information"}</p>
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
              <li>
                <a href="/sitemap.xml">{t.footer.sitemap}</a>
              </li>
            </ul>
          </div>
        </div>
        <span className="footer__wordmark" aria-hidden="true">
          <FitText>Florent Santucci</FitText>
        </span>
        <div className="footer__bottom">
          <span>
            © {year} {site.name}. {t.footer.rights}
          </span>
          <span aria-hidden="true">{t.footer.hint}</span>
          <span>{site.region[locale]}</span>
        </div>
      </div>
    </footer>
  );
}
