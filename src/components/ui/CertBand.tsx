import Image from "next/image";
import { profile } from "@/content/profile";
import { getDictionary } from "@/content/dictionaries";
import type { Locale } from "@/lib/i18n";
import { MotionToggle } from "./MotionToggle";

/**
 * Bandeau défilant du diplôme et des certifications Google (accueil).
 * - Deux copies de la liste pour une boucle sans couture (la 2e est cachée aux lecteurs d'écran).
 * - Un bouton Pause / Lecture (le défilement dure plus de 5 secondes : WCAG 2.2.2),
 *   pause au survol ; liste fixe, sans bouton, si le visiteur réduit les animations.
 * - Les certifications ne sont pas des liens : Skillshop n'a pas de page publique par
 *   certification. Le lien de l'en-tête mène au programme, présenté comme tel.
 */
export function CertBand({ locale, logos = {} }: { locale: Locale; logos?: Record<string, string> }) {
  const t = getDictionary(locale);
  const c = profile.certifications;
  // Le bachelor d'abord, puis les certifications Google : chacun son badge rond, qui remplit le cercle
  const items = [
    { ...profile.degree, logo: logos[profile.degree.slug] ?? null, meta: t.certs.degree },
    ...c.items.map((item) => ({ ...item, logo: logos[item.slug] ?? null, meta: `Certified · ${c.year}` })),
  ];

  const group = (copy: boolean) => (
    <ul className="certband__group" role="list" aria-hidden={copy || undefined}>
      {items.map((item, i) => (
        <li key={item.slug} className="certband__cell">
          <div className="certband__item">
            <span className={`certband__logo${item.logo ? " certband__logo--fill" : ""}`} aria-hidden="true">
              {item.logo ? (
                <Image src={item.logo} alt="" width={128} height={128} />
              ) : (
                <span className="certband__mono">{item.mono}</span>
              )}
            </span>
            <span className="certband__text">
              <span className="certband__index mono" aria-hidden="true">
                {String(i + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
              </span>
              <span className="certband__name">{item.name}</span>
              <span className="certband__meta mono">{item.meta}</span>
            </span>
          </div>
        </li>
      ))}
    </ul>
  );

  return (
    <section id="certifications" className="certband night" aria-labelledby="certband-title">
      <div className="container certband__head">
        <h2 id="certband-title" className="label">
          {t.certs.label}
        </h2>
        <div className="certband__tools">
          <MotionToggle target="certifications" pause={t.certs.pause} play={t.certs.play} className="certband__toggle mono" />
          <a className="certband__verify mono" href={c.url} target="_blank" rel="noopener noreferrer">
            {t.certs.link} <span aria-hidden="true">↗</span>
            <span className="sr-only"> ({t.common.external})</span>
          </a>
        </div>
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
