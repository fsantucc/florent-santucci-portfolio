import type { Locale } from "@/lib/i18n";
import { site } from "./site";

/**
 * Pages légales. Rédigées pour un site personnel suisse soumis à la nLPD.
 * À faire relire par un·e spécialiste avant mise en ligne si l'usage du site évolue
 * (ex. ajout d'outils d'analyse, de publicité ou de vente).
 */

export interface LegalPage {
  title: string;
  /** Description pour les moteurs et les aperçus de lien (pages non indexées, mais partageables). */
  description: string;
  updated: string;
  sections: { title: string; body: string[] }[];
}

const address = site.legalAddress.join(", ");

export const legal: Record<"legal" | "privacy" | "accessibility", Record<Locale, LegalPage>> = {
  legal: {
    fr: {
      title: "Mentions légales",
      description: "Éditeur, hébergement, nature des projets présentés et propriété intellectuelle du portfolio florentsantucci.ch.",
      updated: "Dernière mise à jour : 16 décembre 2026",
      sections: [
        { title: "Éditeur du site", body: [`${address}.`, `Contact : ${site.email}`] },
        {
          title: "Nature du site",
          body: [
            "florentsantucci.ch est le portfolio personnel de Florent Santucci. Il présente ses compétences et ses projets. Il ne vend aucun produit ni service en ligne.",
            "L'agence NextLine, cofondée par Florent Santucci, dispose de son propre site (nextline.ch) et de ses propres mentions légales.",
          ],
        },
        { title: "Hébergement", body: ["Vercel Inc., États-Unis — vercel.com."] },
        {
          title: "Projets présentés",
          body: [
            "Les projets Aurora Studio, LocalFlow, Nexus et Pyra sont des concepts personnels. Les entreprises, personnes, chiffres et données qui y figurent sont fictifs et signalés comme tels. NextLine et PyCraft sont des projets réels.",
          ],
        },
        {
          title: "Propriété intellectuelle",
          body: [
            "Les textes, visuels et le code de ce site sont la propriété de Florent Santucci, sauf mention contraire. Toute reproduction nécessite son accord.",
            "Les polices Archivo, Instrument Serif, Instrument Sans et IBM Plex Mono sont distribuées sous licence SIL Open Font License. Les marques citées appartiennent à leurs propriétaires respectifs.",
          ],
        },
        {
          title: "Liens externes",
          body: ["Ce site contient des liens vers des sites tiers. Florent Santucci n'est pas responsable de leur contenu."],
        },
      ],
    },
    en: {
      title: "Legal notice",
      description: "Publisher, hosting, nature of the projects shown and intellectual property of the florentsantucci.ch portfolio.",
      updated: "Last updated: 16 December 2026",
      sections: [
        { title: "Publisher", body: [`${address}.`, `Contact: ${site.email}`] },
        {
          title: "Nature of the site",
          body: [
            "florentsantucci.ch is the personal portfolio of Florent Santucci. It presents his skills and projects. It sells no products or services online.",
            "The NextLine agency, co-founded by Florent Santucci, has its own website (nextline.ch) and its own legal notice.",
          ],
        },
        { title: "Hosting", body: ["Vercel Inc., United States — vercel.com."] },
        {
          title: "Projects shown",
          body: [
            "The Aurora Studio, LocalFlow, Nexus and Pyra projects are personal concepts. The companies, people, figures and data in them are fictional and labelled as such. NextLine and PyCraft are real projects.",
          ],
        },
        {
          title: "Intellectual property",
          body: [
            "The text, visuals and code of this site belong to Florent Santucci unless stated otherwise. Any reproduction requires his permission.",
            "The Archivo, Instrument Serif, Instrument Sans and IBM Plex Mono typefaces are distributed under the SIL Open Font License. Trademarks mentioned belong to their respective owners.",
          ],
        },
        { title: "External links", body: ["This site links to third-party websites. Florent Santucci is not responsible for their content."] },
      ],
    },
  },
  privacy: {
    fr: {
      title: "Politique de confidentialité",
      description: "Quelles données florentsantucci.ch traite (formulaire, journaux techniques, un seul cookie de langue), pourquoi, et vos droits selon la nLPD.",
      updated: "Dernière mise à jour : 16 décembre 2026",
      sections: [
        {
          title: "Responsable du traitement",
          body: [
            `${address}. Contact : ${site.email}.`,
            "Cette politique s'applique au site florentsantucci.ch, conformément à la loi fédérale sur la protection des données (nLPD).",
          ],
        },
        {
          title: "Formulaire de contact",
          body: [
            "Données traitées : nom, adresse e-mail, sujet et message. Finalité : répondre à votre demande, et rien d'autre.",
            "Le message est transmis par le service d'envoi Resend, puis reçu dans la messagerie Gmail de Florent Santucci, fournie par Google. Il n'est enregistré dans aucune base de données du site.",
            "Les messages sont conservés le temps de l'échange, puis supprimés au plus tard après douze mois, sauf si une relation professionnelle en découle.",
          ],
        },
        {
          title: "Données techniques",
          body: [
            "L'hébergeur Vercel enregistre des journaux techniques (adresse IP, navigateur, pages demandées, date) nécessaires au fonctionnement et à la sécurité du site. Ils ne servent pas à vous identifier ni à établir un profil.",
          ],
        },
        {
          title: "Le site nextline.ch, affiché à votre demande",
          body: [
            "L'accueil, la page Projets et l'étude de cas NextLine montrent une capture du site nextline.ch. Rien n'est chargé depuis nextline.ch tant que vous n'appuyez pas sur « Explorer le site en direct ».",
            "Si vous appuyez sur ce bouton, nextline.ch s'affiche dans la page, servi par les serveurs de NextLine : ceux-ci reçoivent alors votre adresse IP et des informations techniques, et le site peut vous présenter son propre bandeau de cookies. La politique de confidentialité de nextline.ch s'applique à ce contenu.",
          ],
        },
        {
          title: "Cookies",
          body: [
            "Un seul cookie fonctionnel, fs_locale, mémorise la langue choisie (français ou anglais) pendant douze mois. Il n'est déposé que si vous changez de langue.",
            "Aucun cookie publicitaire, aucun outil de mesure d'audience, aucun traceur tiers sur florentsantucci.ch. Les cookies éventuels de nextline.ch, chargé à votre demande, relèvent de ce site et de son consentement.",
          ],
        },
        {
          title: "Communication à l'étranger",
          body: [
            "Vercel, Resend et Google (Gmail) peuvent traiter des données aux États-Unis. Ces transferts reposent sur le Swiss-U.S. Data Privacy Framework lorsque le prestataire y est certifié, ou sur des clauses contractuelles types.",
          ],
        },
        {
          title: "Vos droits",
          body: [
            `Vous pouvez demander l'accès à vos données, leur rectification, leur effacement ou leur remise, et vous opposer à leur traitement, en écrivant à ${site.email}.`,
            "Vous pouvez aussi vous adresser au Préposé fédéral à la protection des données et à la transparence (PFPDT).",
          ],
        },
        { title: "Sécurité", body: ["Le site est servi exclusivement en HTTPS. Les clés d'accès aux services sont stockées côté serveur, jamais dans le navigateur."] },
      ],
    },
    en: {
      title: "Privacy policy",
      description: "What data florentsantucci.ch processes (contact form, technical logs, a single language cookie), why, and your rights under Swiss law.",
      updated: "Last updated: 16 December 2026",
      sections: [
        {
          title: "Controller",
          body: [
            `${address}. Contact: ${site.email}.`,
            "This policy covers florentsantucci.ch, in accordance with the Swiss Federal Act on Data Protection (nFADP).",
          ],
        },
        {
          title: "Contact form",
          body: [
            "Data processed: name, email address, subject and message. Purpose: replying to your request, and nothing else.",
            "The message is sent through the Resend email service, then received in Florent Santucci's Gmail mailbox, provided by Google. It is not stored in any database on the site.",
            "Messages are kept for the duration of the exchange, then deleted after twelve months at the latest, unless a professional relationship follows.",
          ],
        },
        {
          title: "Technical data",
          body: [
            "The host, Vercel, records technical logs (IP address, browser, pages requested, date) needed to run and secure the site. They are not used to identify or profile you.",
          ],
        },
        {
          title: "The nextline.ch website, shown at your request",
          body: [
            "The home page, the Work page and the NextLine case study show a screenshot of nextline.ch. Nothing is loaded from nextline.ch until you press “Explore the live site”.",
            "If you press that button, nextline.ch is displayed in the page, served by NextLine's servers: they then receive your IP address and technical information, and the site may show you its own cookie banner. The nextline.ch privacy policy applies to that content.",
          ],
        },
        {
          title: "Cookies",
          body: [
            "A single functional cookie, fs_locale, remembers your language choice (French or English) for twelve months. It is only set if you switch language.",
            "No advertising cookies, no analytics, no third-party trackers on florentsantucci.ch. Any cookies from nextline.ch, loaded at your request, are governed by that site and its own consent.",
          ],
        },
        {
          title: "Transfers abroad",
          body: [
            "Vercel, Resend and Google (Gmail) may process data in the United States. These transfers rely on the Swiss-U.S. Data Privacy Framework where the provider is certified, or on standard contractual clauses.",
          ],
        },
        {
          title: "Your rights",
          body: [
            `You can ask to access, correct, delete or receive your data, and object to its processing, by writing to ${site.email}.`,
            "You can also contact the Federal Data Protection and Information Commissioner (FDPIC).",
          ],
        },
        { title: "Security", body: ["The site is served over HTTPS only. Service access keys are stored server-side, never in the browser."] },
      ],
    },
  },
  accessibility: {
    fr: {
      title: "Accessibilité",
      description: "Le niveau visé (WCAG 2.2 AA), ce qui est en place sur florentsantucci.ch, les limites connues et comment signaler un obstacle.",
      updated: "Dernière mise à jour : 18 décembre 2026",
      sections: [
        {
          title: "Objectif",
          body: ["Ce site vise le niveau AA des WCAG 2.2. L'accessibilité fait partie du design, pas d'une vérification de fin de projet."],
        },
        {
          title: "Ce qui est en place",
          body: [
            "Navigation complète au clavier, focus toujours visible, lien d'évitement vers le contenu.",
            "Contrastes de texte vérifiés page par page avec l'outil axe-core, structure de titres cohérente, HTML sémantique.",
            "Animations désactivées si votre système demande de réduire les mouvements. Le bandeau défilant des certifications a un bouton Pause et s'arrête au survol. Le carrousel des projets de l'accueil a lui aussi un bouton Pause, s'arrête au survol et dès que le clavier y entre, et ne défile pas seul si votre système demande de réduire les mouvements. Aucune information n'est transmise uniquement par une animation, une couleur ou un survol.",
            "Formulaire de contact avec libellés explicites, messages d'erreur liés aux champs et récapitulatif des erreurs.",
          ],
        },
        {
          title: "Limites connues",
          body: [
            "L'élément animé de la page d'accueil est décoratif : il est décrit par un texte alternatif et peut être piloté par un bouton.",
            "Les maquettes des études de cas sont des illustrations ; leur contenu essentiel est repris dans le texte et les légendes.",
            "Le site nextline.ch, chargé à la demande dans une fenêtre, relève de l'accessibilité de NextLine.",
            "Les tests avec lecteurs d'écran (VoiceOver, NVDA) restent à compléter.",
          ],
        },
        { title: "Signaler un problème", body: [`Un obstacle ? Écrivez à ${site.email} : je corrigerai dès que possible.`] },
      ],
    },
    en: {
      title: "Accessibility",
      description: "The target level (WCAG 2.2 AA), what is in place on florentsantucci.ch, known limitations and how to report a barrier.",
      updated: "Last updated: 18 December 2026",
      sections: [
        { title: "Goal", body: ["This site targets WCAG 2.2 level AA. Accessibility is part of the design, not an end-of-project check."] },
        {
          title: "What's in place",
          body: [
            "Full keyboard navigation, always-visible focus, a skip link to the content.",
            "Text contrast checked page by page with axe-core, a consistent heading structure, semantic HTML.",
            "Animations are switched off if your system asks for reduced motion. The scrolling certifications band has a Pause button and stops on hover. The projects carousel on the home page also has a Pause button, stops on hover and as soon as the keyboard enters it, and doesn't advance on its own if your system asks for reduced motion. No information relies only on animation, colour or hover.",
            "Contact form with explicit labels, errors linked to their fields and an error summary.",
          ],
        },
        {
          title: "Known limitations",
          body: [
            "The animated element on the home page is decorative: it has a text alternative and can be controlled with a button.",
            "Case study mock-ups are illustrations; their essential content is repeated in the text and captions.",
            "The nextline.ch website, loaded on request in a window, falls under NextLine's own accessibility.",
            "Screen reader testing (VoiceOver, NVDA) is still to be completed.",
          ],
        },
        { title: "Report a problem", body: [`Found a barrier? Write to ${site.email} and I'll fix it as soon as I can.`] },
      ],
    },
  },
};
