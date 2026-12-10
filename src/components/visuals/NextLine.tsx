import { BrowserFrame } from "./Frame";

/**
 * Reconstitution de la page d'accueil de nextline.ch (version de décembre 2026,
 * thème clair). Textes repris du site réel ; photos remplacées par des initiales.
 * Dessinée en em : s'adapte à la largeur de son conteneur (voir styles/nextline.css).
 */

/** Logo NextLine (tracés repris de nextline.ch) : le N en deux pièces + le mot. */
const MARK =
  "M0 0L24 0L79 34.1L79 57.1L24 23L24 100L0 100ZM112 100L88 100L33 65.9L33 42.9L88 77L88 0L112 0Z";
const WORDMARK =
  "M0 0L30 0L76 64.79L76 0L101 0L101 100L71 100L25 35.21L25 100L0 100ZM115 0L191 0L191 21L140 21L140 39.5L182 39.5L182 60.5L140 60.5L140 79L191 79L191 100L115 100ZM198 0L228 0L248.5 28.87L269 0L299 0L263.5 50L299 100L269 100L248.5 71.13L228 100L198 100L233.5 50ZM306 0L388 0L388 21L359.5 21L359.5 100L334.5 100L334.5 21L306 21ZM399 0L424 0L424 79L468 79L468 100L399 100ZM479 0L504 0L504 100L479 100ZM518 0L548 0L594 64.79L594 0L619 0L619 100L589 100L543 35.21L543 100L518 100ZM633 0L709 0L709 21L658 21L658 39.5L700 39.5L700 60.5L658 60.5L658 79L709 79L709 100L633 100Z";

function Logo() {
  return (
    <svg className="nlp-logo" viewBox="0 0 980 200" aria-hidden="true">
      <path fill="#6b46ff" transform="scale(2)" d={MARK} />
      <path fill="currentColor" transform="translate(271 50)" d={WORDMARK} />
    </svg>
  );
}

function Duo({ label, sub }: { label: React.ReactNode; sub: string }) {
  return (
    <span className="nlp-duo">
      <span className="nlp-avatars">
        <i>F</i>
        <i>M</i>
      </span>
      <span>
        <span className="nlp-duo__name">{label}</span>
        <small>{sub}</small>
      </span>
    </span>
  );
}

const STATS = [
  { value: "75 %", label: "des consommateurs choisissent une entreprise locale en moins de 30 minutes", source: "BrightLocal 2026, USA" },
  { value: "+8,4 %", label: "de conversions quand un site mobile gagne 0,1 seconde", source: "Deloitte pour Google, 2020" },
  { value: "45 %", label: "des visites web en Suisse se font sur smartphone", source: "StatCounter 2026" },
  { value: "76 %", label: "des adultes en Suisse utilisent déjà un assistant IA", source: "Comparis 2026" },
];

const STEPS = [
  { title: "Appel découverte", body: "Trente minutes pour comprendre votre activité, vos clients et ce que le site doit vous apporter." },
  { title: "Proposition écrite", body: "Une offre claire : périmètre, prix, délais, ce qui est inclus et ce qui ne l'est pas." },
  { title: "Structure et maquette", body: "Nous définissons les pages et leur contenu, puis vous validez une première maquette." },
  { title: "Développement", body: "Intégration, textes, optimisation mobile, vitesse et bases du référencement." },
  { title: "Mise en ligne", body: "Domaine, sécurité, suivi des demandes de contact : tout est vérifié avant publication." },
  { title: "Suivi", body: "Maintenance, mises à jour et évolutions selon la formule choisie." },
];

const FAQ = [
  "Pourquoi CHF 100.– par mois au lieu d'un prix unique ?",
  "Suis-je engagé sur une durée minimale ?",
  "Y a-t-il des frais de mise en service ?",
  "Qui est propriétaire du site ?",
  "En combien de temps mon site est-il en ligne ?",
  "L'hébergement, le nom de domaine, la maintenance et les modifications sont-ils compris ?",
  "Et si mon projet dépasse le cadre de l'abonnement ?",
  "Serai-je premier sur Google ?",
];

const TOOLS = [
  ["Next.js", "Framework web"],
  ["React", "Interfaces"],
  ["TypeScript", "Code fiable"],
  ["Tailwind CSS", "Design system"],
  ["Vercel", "Hébergement et déploiement"],
  ["Resend", "E-mails transactionnels"],
  ["Google Search Console", "Suivi du référencement"],
  ["Google Business Profile", "Visibilité locale"],
];

const TECH = [
  { title: "Rapide", body: "Code léger, images aux formats modernes, chargement progressif. Le site s'affiche vite, y compris sur mobile en 4G." },
  { title: "Référencé", body: "Structure des titres, métadonnées, données structurées, plan du site et vitesse traités pendant la création, pas après." },
  { title: "Accessible", body: "Contrastes, navigation au clavier, textes alternatifs et formulaires lisibles : un site utilisable par tous vos visiteurs." },
  { title: "Sécurisé", body: "HTTPS, en-têtes de sécurité, dépendances à jour et formulaires protégés contre les robots." },
];

/** Tarifs : utilisés dans la page et dans l'étude de cas. */
function Pricing() {
  return (
    <div className="nlp-pricing">
      <div className="nlp-card">
        <div className="nlp-card__top">
          Offre de lancement <span className="nlp-tag">Indépendants et PME</span>
        </div>
        <p className="nlp-price">
          <small>CHF</small>
          <b>100.–</b>
          <small>/ mois</small>
        </p>
        <ul className="nlp-list">
          <li>Sans engagement</li>
          <li>Pas d&apos;investissement de départ</li>
          <li>Conçu, mis en ligne et suivi par NextLine</li>
          <li>Hébergement inclus</li>
          <li>Maintenance incluse 7 jours sur 7</li>
          <li>Le site et le nom de domaine vous appartiennent</li>
        </ul>
        <span className="nlp-seats">
          {Array.from({ length: 10 }, (_, i) => (
            <i key={i} />
          ))}
        </span>
        <small className="nlp-seats__label">10 places restantes sur 10</small>
        <div className="nlp-card__foot">
          <span className="nlp-btn">Réserver ma place →</span>
          <span className="nlp-link">Détail et conditions</span>
        </div>
      </div>
      <div className="nlp-card nlp-card--soft">
        <div className="nlp-card__top">
          Projet sur mesure <span className="nlp-tag nlp-tag--grey">Premium</span>
        </div>
        <p className="nlp-quote">Sur devis</p>
        <p className="nlp-card__text">Pour les projets qui demandent une identité, des fonctionnalités ou des intégrations spécifiques.</p>
        <ul className="nlp-list">
          <li>Design conçu pour votre marque, sans modèle préexistant</li>
          <li>Fonctionnalités et intégrations selon votre besoin</li>
          <li>Cadrage et périmètre écrits avant de commencer</li>
          <li>Devis détaillé, livraison par étapes</li>
        </ul>
        <div className="nlp-card__foot nlp-card__foot--end">
          <span className="nlp-btn nlp-btn--dark">Demander un devis sur mesure →</span>
          <span className="nlp-link">Notre approche</span>
        </div>
      </div>
    </div>
  );
}

function TechCards() {
  return (
    <div className="nlp-tech__cards">
      {TECH.map((item, i) => (
        <div key={item.title} className="nlp-tech__card">
          <span className="nlp-mono">0{i + 1}</span>
          <b>{item.title}</b>
          <p>{item.body}</p>
        </div>
      ))}
    </div>
  );
}

function Tools() {
  return (
    <div className="nlp-tools">
      <b>Les outils avec lesquels nous travaillons</b>
      <span className="nlp-tools__list">
        {TOOLS.map(([name, role]) => (
          <span key={name}>
            <b>{name}</b> {role}
          </span>
        ))}
      </span>
    </div>
  );
}

/** Toute la page d'accueil, à faire défiler. */
export function NextLinePage() {
  return (
    <div className="nlp" aria-hidden="true">
      <div className="nlp-nav">
        <Logo />
        <span className="nlp-nav__links">
          <span>Services ⌄</span>
          <span>Offre CHF 100.–</span>
          <span>Réalisations</span>
          <span>Agence ⌄</span>
          <span>Blog</span>
        </span>
        <span className="nlp-btn nlp-btn--sm">Demander un devis →</span>
      </div>

      {/* Héros */}
      <div className="nlp-hero">
        <div className="nlp-hero__text">
          <span className="nlp-pill">
            <b>Offre de lancement</b> CHF 100.–/mois · 10 places restantes →
          </span>
          <span className="nlp-kicker">Agence de création de site web en Suisse romande</span>
          <p className="nlp-hero__title">
            Des sites web qui inspirent confiance <em>et font venir des clients.</em>
          </p>
          <p className="nlp-hero__lead">
            NextLine conçoit et développe les sites internet des indépendants, PME et commerces de Suisse romande. Dès CHF
            100.– par mois sans engagement, ou entièrement sur mesure pour les projets ambitieux.
          </p>
          <span className="nlp-hero__ctas">
            <span className="nlp-btn">Demander un devis →</span>
            <span className="nlp-btn nlp-btn--ghost">Voir l&apos;offre à CHF 100.–/mois</span>
          </span>
          <Duo
            label={
              <>
                <b>Florent et Maxim</b>, vos deux interlocuteurs
              </>
            }
            sub="Réponse sous 24 heures ouvrables"
          />
          <ul className="nlp-checks">
            <li>Prix affichés, conditions écrites</li>
            <li>Un interlocuteur unique</li>
            <li>Mobile et référencement dès la conception</li>
            <li>Basée dans la région lausannoise</li>
          </ul>
        </div>
        <div className="nlp-hero__art">
          <span className="nlp-dim">1440 px</span>
          <div className="nlp-laptop">
            <div className="nlp-laptop__screen">
              <div className="nlp-mini">
                <span className="nlp-mini__brand">
                  <i /> Votre entreprise
                </span>
                <span className="nlp-mini__kicker">Votre métier · votre ville</span>
                <span className="nlp-mini__title">Votre savoir-faire, trouvé en un clic.</span>
                <span className="nlp-mini__line" />
                <span className="nlp-mini__line nlp-mini__line--short" />
                <span className="nlp-mini__btns">
                  <i>Demander un devis</i>
                  <i />
                </span>
              </div>
              <div className="nlp-plan">
                <svg viewBox="0 0 100 70" preserveAspectRatio="none" aria-hidden="true">
                  <rect x="8" y="10" width="84" height="40" />
                  <line x1="8" y1="10" x2="92" y2="50" />
                  <line x1="92" y1="10" x2="8" y2="50" />
                  <rect x="8" y="56" width="38" height="10" />
                  <rect x="54" y="56" width="38" height="10" />
                </svg>
                <span className="nlp-plan__tag">Plan</span>
              </div>
              <span className="nlp-handle">‹›</span>
            </div>
            <div className="nlp-laptop__base" />
          </div>
          <div className="nlp-codecard">
            <span className="nlp-code-t">&lt;Site</span>
            <span>
              {"  "}client=<span className="nlp-code-s">&quot;Votre entreprise&quot;</span>
            </span>
            <span>{"  "}mobile</span>
            <span>{"  "}référencé</span>
            <span>{"  "}accessible</span>
            <span className="nlp-code-t">/&gt;</span>
          </div>
        </div>
      </div>

      <svg className="nlp-rule" viewBox="0 0 600 16" preserveAspectRatio="none" aria-hidden="true">
        <polyline points="0,13 345,13 362,3 600,3" />
      </svg>

      {/* Trois blocages */}
      <div className="nlp-sec nlp-sec--white">
        <div className="nlp-wrap">
          <div className="nlp-split">
            <p className="nlp-h2">Être présent en ligne ne devrait pas être un pari à plusieurs milliers de francs.</p>
            <p className="nlp-p">Trois blocages fréquents quand on veut un site, et ce que nous faisons à la place.</p>
          </div>
          <div className="nlp-cols3">
            <div className="nlp-col">
              <svg className="nlp-spark" viewBox="0 0 60 24" aria-hidden="true">
                <polyline points="2,20 14,20 20,15 30,15 36,8 46,8 52,3 58,3" />
              </svg>
              <p className="nlp-col__problem">Un site coûte plusieurs milliers de francs avant d&apos;avoir rapporté quoi que ce soit.</p>
              <p className="nlp-col__solution">Un abonnement mensuel, sans engagement : le site se paie au fil des mois, pas d&apos;un coup.</p>
              <p className="nlp-col__foot">
                <b>CHF 100.–</b>
                par mois · hébergement inclus, aucuns frais de mise en place
                <span className="nlp-link">Voir l&apos;offre en détail →</span>
              </p>
            </div>
            <div className="nlp-col">
              <svg className="nlp-spark" viewBox="0 0 60 24" aria-hidden="true">
                <polyline points="2,20 20,20 40,4 58,4" />
              </svg>
              <p className="nlp-col__problem">Vos clients vous cherchent sur Google et trouvent vos concurrents.</p>
              <p className="nlp-col__solution">Un site construit pour le référencement dès le départ, et une fiche Google soignée.</p>
              <p className="nlp-col__foot">
                <span className="nlp-col__stat">71 %</span> passent par Google pour trouver une entreprise locale · BrightLocal
                2026, USA
              </p>
            </div>
            <div className="nlp-col">
              <svg className="nlp-spark" viewBox="0 0 60 24" aria-hidden="true">
                <polyline points="2,20 18,20 36,6 58,6" />
              </svg>
              <p className="nlp-col__problem">Le prestataire précédent ne répond plus et rien ne peut être modifié.</p>
              <p className="nlp-col__solution">Un interlocuteur unique, joignable, qui s&apos;occupe des mises à jour.</p>
              <div className="nlp-col__foot">
                <Duo label={<b>Florent &amp; Maxim</b>} sub="Réponse 7 jours sur 7, de 8 h à 20 h" />
                <span className="nlp-link">Écrire sur WhatsApp →</span>
              </div>
            </div>
          </div>

          <span className="nlp-kicker">Pourquoi un bon site compte</span>
          <div className="nlp-stats">
            {STATS.map((s) => (
              <div key={s.value} className="nlp-stat">
                <b>{s.value}</b>
                <span>{s.label}</span>
                <small>{s.source}</small>
              </div>
            ))}
          </div>
          <p className="nlp-note">Chiffres publics tirés d&apos;études indépendantes, pas des résultats de NextLine : chaque source est indiquée.</p>
        </div>
      </div>

      {/* Services */}
      <div className="nlp-sec">
        <div className="nlp-wrap">
          <span className="nlp-kicker nlp-kicker--first">Services</span>
          <p className="nlp-h2">
            Un site d&apos;abord. <em>De la visibilité ensuite.</em>
          </p>
          <p className="nlp-p nlp-p--gap">Quatre expertises qui se complètent, à activer selon votre étape et votre budget.</p>
          <div className="nlp-tabs">
            {["Création web", "Référencement SEO", "Marketing digital", "Publicité en ligne"].map((tab, i) => (
              <span key={tab} className={`nlp-tab${i === 0 ? " is-on" : ""}`}>
                <small>0{i + 1}</small>
                {tab}
              </span>
            ))}
            <span className="nlp-tabs__arrows">
              <i>←</i>
              <i>→</i>
            </span>
          </div>
          <div className="nlp-panel">
            <div className="nlp-panel__text">
              <span className="nlp-mono">01 / 04</span>
              <span className="nlp-kicker">Création web ↗</span>
              <p className="nlp-panel__title">Des sites web clairs, rapides et faits pour durer.</p>
              <p className="nlp-p">Des sites rapides, clairs et pensés pour transformer une visite en demande.</p>
              <span className="nlp-pricecard">
                <small>10 places restantes</small>
                <b>
                  CHF 100.– <small>/ mois</small>
                </b>
                <small>Site professionnel, sans engagement</small>
              </span>
            </div>
            <div className="nlp-panel__art">
              <span className="nlp-coords">
                46.52° N · 6.63° E<br />
                LAUSANNE, CH
              </span>
              <span className="nlp-wire">
                <i />
                <i />
                <i />
              </span>
              <span className="nlp-codebox">
                <span>1 &lt;section class=&quot;hero&quot;&gt;</span>
                <span>2 {"  "}&lt;h1&gt;Votre savoir-faire&lt;/h1&gt;</span>
                <span>3 {"  "}&lt;a href=&quot;/devis&quot;&gt;</span>
                <span>4 {"    "}Demander un devis</span>
                <span>5 {"  "}&lt;/a&gt;</span>
                <span>6 &lt;/section&gt;</span>
              </span>
              <span className="nlp-shot">
                <i />
                <b>Votre savoir-faire, trouvé en un clic.</b>
                <span />
              </span>
              <span className="nlp-track">
                <small>01 / Plan</small>
                <small>02 / Développement</small>
                <small>03 / En ligne</small>
              </span>
            </div>
            <div className="nlp-panel__list">
              {[
                ["Site vitrine", "Présenter votre activité clairement et recevoir des demandes de contact."],
                ["Site e-commerce", "Vendre en ligne en Suisse avec une boutique simple à gérer."],
                ["Refonte de site", "Moderniser un site existant sans perdre son référencement."],
                ["Développement sur mesure", "Fonctionnalités spécifiques, intégrations et outils web adaptés à vos processus."],
              ].map(([title, body]) => (
                <span key={title}>
                  <b>/ {title}</b>
                  {body}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Tarifs */}
      <div className="nlp-sec nlp-sec--white">
        <div className="nlp-wrap">
          <span className="nlp-kicker nlp-kicker--first">Tarifs</span>
          <p className="nlp-h2">Deux façons de travailler avec nous</p>
          <p className="nlp-p nlp-p--gap">
            Un abonnement accessible pour être en ligne rapidement, ou un projet entièrement sur mesure. Dans les deux cas : un
            interlocuteur, un prix écrit, aucune surprise.
          </p>
          <Pricing />
        </div>
      </div>

      {/* Étapes */}
      <div className="nlp-sec">
        <div className="nlp-wrap">
          <span className="nlp-kicker nlp-kicker--first">Étape par étape</span>
          <p className="nlp-h2">Votre projet, étape par étape</p>
          <div className="nlp-steps">
            {STEPS.map((step, i) => (
              <div key={step.title} className="nlp-step">
                <b>0{i + 1}</b>
                <span>{step.title}</span>
                <p>{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Technique */}
      <div className="nlp-sec nlp-sec--white">
        <div className="nlp-wrap nlp-tech">
          <div>
            <span className="nlp-kicker nlp-kicker--first">Savoir-faire technique</span>
            <p className="nlp-h2">Un beau site, et ce qu&apos;il y a sous le capot.</p>
            <p className="nlp-p nlp-p--gap">
              Le design attire l&apos;attention. La technique décide si le visiteur reste, vous trouve sur Google et vous contacte.
              Chaque projet NextLine suit les mêmes standards.
            </p>
          </div>
          <div>
            <TechCards />
            <Tools />
          </div>
        </div>
      </div>

      {/* Réalisations */}
      <div className="nlp-sec">
        <div className="nlp-wrap">
          <div className="nlp-split">
            <div>
              <span className="nlp-kicker nlp-kicker--first">Réalisations</span>
              <p className="nlp-h2">Chaque grande collaboration commence quelque part.</p>
            </div>
            <p className="nlp-p">
              NextLine vient de se lancer : les projets que nous construisons avec nos clients seront présentés ici, avec leur
              accord. Pas de faux projets en attendant.
            </p>
          </div>
          <div className="nlp-works">
            {["Site vitrine", "E-commerce", "Refonte"].map((title, i) => (
              <span key={title} className="nlp-work">
                <span className="nlp-work__bar">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="nlp-work__skeleton">
                  <i />
                  <i />
                  <i />
                </span>
                <small>0{i + 1}</small>
                <b>{title}</b>
                <span>Emplacement disponible pour une future réalisation.</span>
                <em>+</em>
              </span>
            ))}
          </div>
          <span className="nlp-link nlp-link--gap">Devenir l&apos;un des 10 premiers clients →</span>
        </div>
      </div>

      {/* Pourquoi NextLine */}
      <div className="nlp-sec nlp-sec--white">
        <div className="nlp-wrap nlp-why">
          <div>
            <span className="nlp-kicker nlp-kicker--first">Nos engagements</span>
            <p className="nlp-h2">Pourquoi NextLine</p>
            <p className="nlp-p nlp-p--gap">
              Pas d&apos;années d&apos;expérience inventées ni de logos de clients empruntés. Trois engagements que vous pouvez
              vérifier.
            </p>
            <span className="nlp-founders">
              <span className="nlp-founder">
                <i>FS</i>
                <b>Florent Santucci</b>
                <small>Co-fondateur &amp; directeur de la stratégie digitale</small>
              </span>
              <span className="nlp-founder nlp-founder--low">
                <i>MD</i>
                <b>Maxim Dutruel</b>
                <small>Co-fondateur &amp; directeur des projets web</small>
              </span>
            </span>
          </div>
          <div className="nlp-values">
            {[
              ["Accessible", "CHF 100.– par mois, sans engagement. Vous n'avancez pas des milliers de francs pour être présent en ligne."],
              ["Transparente", "Prix affichés, conditions écrites, aucune promesse de première place sur Google. Ce qui est inclus est dit, ce qui ne l'est pas aussi."],
              ["Proche et réactive", "Une agence de la région lausannoise et un interlocuteur unique, du premier appel aux mises à jour."],
            ].map(([title, body]) => (
              <span key={title} className="nlp-value">
                <b>{title}</b>
                {body}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="nlp-sec">
        <div className="nlp-wrap nlp-faq">
          <div>
            <span className="nlp-kicker nlp-kicker--first">Questions</span>
            <p className="nlp-h2">Questions fréquentes</p>
          </div>
          <span className="nlp-faq__list">
            {FAQ.map((q) => (
              <span key={q}>
                {q}
                <i>+</i>
              </span>
            ))}
          </span>
        </div>
      </div>

      {/* Contact */}
      <div className="nlp-sec nlp-sec--tight">
        <div className="nlp-contact">
          <svg className="nlp-contact__mark" viewBox="0 0 112 100" aria-hidden="true">
            <path d={MARK} />
          </svg>
          <span className="nlp-contact__top">
            <span className="nlp-kicker nlp-kicker--first">Contact</span>
            <span className="nlp-live">Joignables maintenant</span>
          </span>
          <p className="nlp-h2">
            Votre prochain site commence par <em>une conversation.</em>
          </p>
          <p className="nlp-p nlp-p--gap">
            Trente minutes pour comprendre votre activité et vos objectifs. Ensuite, une proposition écrite, claire, sans
            engagement.
          </p>
          <span className="nlp-contact__foot">
            <Duo label={<b>Florent vous répond directement</b>} sub="Réponse sous 24 h ouvrables" />
            <span className="nlp-contact__btns">
              <span className="nlp-btn">Nous contacter →</span>
              <span className="nlp-btn nlp-btn--line">WhatsApp</span>
            </span>
          </span>
        </div>
      </div>

      {/* Pied de page */}
      <div className="nlp-foot">
        <div className="nlp-wrap nlp-foot__grid">
          <span className="nlp-foot__brand">
            <Logo />
            <span>
              Agence web suisse. Création de sites internet pour PME, indépendants et commerces de Suisse romande, en abonnement
              ou sur mesure.
            </span>
            <span className="nlp-foot__card">
              <small>Offre de lancement · 10 places restantes</small>
              <b>Site professionnel dès CHF 100.–/mois</b>
            </span>
          </span>
          <span className="nlp-foot__col">
            <small>/ Services</small>
            <b>Création web</b>
            <span>Site vitrine</span>
            <span>Site e-commerce</span>
            <span>Refonte de site</span>
            <b>Référencement SEO</b>
            <span>Audit SEO · SEO local · GEO</span>
          </span>
          <span className="nlp-foot__col">
            <small>/ Agence</small>
            <span>Offre de lancement</span>
            <span>Tous les services</span>
            <span>Réalisations</span>
            <span>Blog</span>
            <span>À propos</span>
            <span>Demander un devis</span>
          </span>
          <span className="nlp-foot__col">
            <small>/ Contact</small>
            <span>contact@nextline.ch</span>
            <span>WhatsApp, 7 j/7 de 8 h à 20 h</span>
            <small>/ Zones desservies</small>
            <span>Lausanne, Renens, Prilly</span>
            <span>Suisse romande, à distance</span>
          </span>
        </div>
        <div className="nlp-wrap nlp-foot__legal">
          <span>© 2026 NextLine</span>
          <span>Mentions légales · Confidentialité · Conditions générales</span>
        </div>
        <span className="nlp-foot__word">NEXTLINE</span>
      </div>
    </div>
  );
}

/**
 * Vignette (accueil, page Projets) : la page dans une fenêtre de navigateur.
 * Au survol de la carte, la page défile d'elle-même jusqu'en bas.
 */
export function NextLineSite() {
  return (
    <BrowserFrame url="nextline.ch" tone="light">
      <div className="nlw">
        <div className="nlw__page">
          <NextLinePage />
        </div>
      </div>
    </BrowserFrame>
  );
}

/** Étude de cas : l'offre de lancement et le sur-mesure, côte à côte. */
export function NextLineOffer() {
  return (
    <div className="nlp nlp--embed" aria-hidden="true">
      <Pricing />
    </div>
  );
}

/** Étude de cas : engagements techniques et outils. */
export function NextLineStack() {
  return (
    <div className="nlp nlp--embed" aria-hidden="true">
      <TechCards />
      <Tools />
    </div>
  );
}
