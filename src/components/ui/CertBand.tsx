import Image from "next/image";
import { cv } from "@/content/cv";
import { getDictionary } from "@/content/dictionaries";
import type { Locale } from "@/lib/i18n";

/**
 * Bandeau défilant des certifications Google.
 * - Deux copies de la liste pour une boucle sans couture (la 2e est cachée
 *   aux lecteurs d'écran et retirée de la tabulation).
 * - Pause au survol et au focus ; liste fixe si le visiteur réduit les animations.
 */
export function CertBand({
  locale,
  logos = {},
  index,
}: {
  locale: Locale;
  logos?: Record<string, string>;
  /** Numéro de la pièce sur la page CV (« 04 »), affiché devant le titre. */
  index?: string;
}) {
  const t = getDictionary(locale);
  const c = cv.certifications;
  const items = c.items.map((item) => ({ ...item, logo: logos[item.slug] ?? null }));

  const group = (copy: boolean) => (
    <ul className="certband__group" role="list" aria-hidden={copy || undefined}>
      {items.map((item, i) => (
        <li key={item.slug} className="certband__cell">
          <a
            className="certband__item"
            href={c.url}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={copy ? -1 : undefined}
          >
            <span className="certband__logo" aria-hidden="true">
              {item.logo ? (
                <Image src={item.logo} alt="" width={64} height={64} />
              ) : (
                <span className="certband__mono">{item.mono}</span>
              )}
            </span>
            <span className="certband__text">
              <span className="certband__index mono">
                {String(i + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
              </span>
              <span className="certband__name">{item.name}</span>
              <span className="certband__meta mono">
                Certified · {c.year} <span aria-hidden="true">↗</span>
                <span className="sr-only"> ({t.common.external})</span>
              </span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );

  return (
    <section className="certband night" aria-labelledby="certband-title">
      <div className="container certband__head">
        <h2 id="certband-title" className="label">
          {index && <span className="certband__piece">{index}</span>}
          {t.cvPage.certsLabel}
        </h2>
        <a className="certband__verify mono" href={c.url} target="_blank" rel="noopener noreferrer">
          {t.cvPage.certsVerify} <span aria-hidden="true">↗</span>
          <span className="sr-only"> ({t.common.external})</span>
        </a>
      </div>
      <div className="certband__viewport">
        <div className="certband__track">
          {group(false)}
          {group(true)}
        </div>
      </div>
    </section>
  );
}
