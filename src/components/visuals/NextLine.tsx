import { BrowserFrame } from "./Frame";

/** Reconstitution de nextline.ch — textes repris du site réel (FR). */
export function NextLineSite() {
  return (
    <BrowserFrame url="nextline.ch" tone="dark">
      <div className="nl">
        <div className="nl__nav">
          <span className="nl__logo">
            Next<b>Line</b>
          </span>
          <span className="nl__links">
            <span>Services</span>
            <span>Offre CHF 100.–</span>
            <span>Réalisations</span>
            <span>Blog</span>
            <span>À propos</span>
          </span>
          <span className="nl__cta-sm">Contact</span>
        </div>
        <div className="nl__hero">
          <span className="nl__badge">Agence web · Région lausannoise</span>
          <p className="nl__title">Des sites web qui inspirent confiance et font venir des clients.</p>
          <p className="nl__sub">Pour les PME, indépendants et commerces de Suisse romande. Abonnement mensuel ou projet sur mesure.</p>
          <div className="nl__buttons">
            <span className="nl__btn nl__btn--primary">Voir l&apos;offre CHF 100.–</span>
            <span className="nl__btn">Réserver un appel</span>
          </div>
        </div>
        <div className="nl__code" aria-hidden="true">
          <span className="nl__tag">&lt;Site</span> <span className="nl__attr">client</span> <span className="nl__attr">mobile</span>{" "}
          <span className="nl__attr">référencé</span> <span className="nl__attr">accessible</span> <span className="nl__tag">/&gt;</span>
        </div>
        <div className="nl__services">
          {["Création web", "Référencement SEO", "Marketing digital", "Publicité en ligne"].map((s) => (
            <span key={s} className="nl__service">
              <i />
              {s}
            </span>
          ))}
        </div>
      </div>
    </BrowserFrame>
  );
}

export function NextLineOffer() {
  return (
    <div className="nl-offer">
      <div className="nl-offer__card nl-offer__card--main">
        <span className="nl-offer__kicker">Offre de lancement · 10 places</span>
        <p className="nl-offer__price">
          CHF 100.–<small>/ mois</small>
        </p>
        <ul>
          <li>Sans engagement, sans frais de démarrage</li>
          <li>Hébergement et maintenance 7j/7</li>
          <li>Modifications incluses</li>
          <li>Site et domaine au nom du client</li>
          <li>Code remis en cas de départ</li>
        </ul>
      </div>
      <div className="nl-offer__card">
        <span className="nl-offer__kicker">Projet sur mesure</span>
        <p className="nl-offer__price">Sur devis</p>
        <ul>
          <li>Design propre à la marque</li>
          <li>Fonctionnalités et intégrations</li>
          <li>Cahier des charges écrit</li>
          <li>Livraison par étapes</li>
        </ul>
      </div>
    </div>
  );
}

export function NextLineStack() {
  const tools = ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel", "Resend", "Search Console", "Business Profile"];
  const commitments = ["Rapide", "Référencé", "Accessible", "Sécurisé"];
  return (
    <div className="nl-stack">
      <div className="nl-stack__tools">
        {tools.map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>
      <div className="nl-stack__commit">
        {commitments.map((c, i) => (
          <div key={c}>
            <span>0{i + 1}</span>
            <b>{c}</b>
          </div>
        ))}
      </div>
    </div>
  );
}
