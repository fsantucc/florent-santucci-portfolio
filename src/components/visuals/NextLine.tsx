import Image, { getImageProps } from "next/image";
import type { Locale } from "@/lib/i18n";
import { PhoneFrame } from "./Frame";
import { Shot } from "./Shot";

/**
 * NextLine — de vraies captures de nextline.ch (public/projects/nextline/),
 * datées, plutôt qu'une copie codée du site qui finirait par en diverger.
 * Pour les refaire : `node scripts/nextline/capture.cjs` (README, « NextLine »).
 */
const DIR = "/projects/nextline";

/** Date des captures actuelles (AAAA-MM-JJ). */
export const NEXTLINE_CAPTURED_ON = "2026-12-16";

export function captureDate(locale: Locale): string {
  return new Intl.DateTimeFormat(locale === "fr" ? "fr-CH" : "en-GB", { day: "numeric", month: "long", year: "numeric" }).format(
    new Date(`${NEXTLINE_CAPTURED_ON}T12:00:00`),
  );
}

const homeAlt = (locale: Locale) =>
  locale === "fr"
    ? "Capture de l'accueil de nextline.ch : « Des sites web qui inspirent confiance et font venir des clients. », avec les boutons « Réserver un appel gratuit » et « Voir l'offre à CHF 100.–/mois »."
    : "Screenshot of the nextline.ch home page: “Des sites web qui inspirent confiance et font venir des clients.” (websites that inspire trust and bring in clients), with the buttons to book a free call and see the CHF 100/month offer.";

/**
 * L'image de la fenêtre « site en direct » : la capture mobile sur petit écran,
 * la capture bureau ailleurs. Remplacée par le vrai site quand le visiteur le demande.
 * portrait : toujours la capture mobile (fenêtre plus haute que large, aperçu de la page Projets).
 * eager : image vue dès l'arrivée sur la page (étude de cas, haut de la page Projets) —
 *   chargée tout de suite plutôt qu'à l'approche (sans priorité haute : sur téléphone,
 *   elle est souvent sous la ligne de flottaison et ne doit pas retarder le texte).
 */
export function NextLinePoster({
  locale,
  eager = false,
  decorative = false,
  portrait = false,
}: {
  locale: Locale;
  eager?: boolean;
  decorative?: boolean;
  portrait?: boolean;
}) {
  const alt = decorative ? "" : homeAlt(locale);
  const common = { loading: eager ? ("eager" as const) : ("lazy" as const) };
  if (portrait) {
    return (
      <Image
        className="nl-poster"
        src={`${DIR}/accueil-mobile.webp`}
        width={970}
        height={1800}
        sizes="(max-width: 1240px) 40vw, 500px"
        alt={alt}
        {...common}
      />
    );
  }
  const sizes = "(max-width: 640px) 100vw, (max-width: 1240px) 90vw, 1180px";
  const mobile = getImageProps({ src: `${DIR}/accueil-mobile.webp`, width: 970, height: 1800, alt, sizes, ...common }).props;
  const desktop = getImageProps({ src: `${DIR}/accueil.webp`, width: 1376, height: 868, alt, sizes, ...common }).props;
  return (
    <picture className="nl-poster">
      <source media="(max-width: 640px)" srcSet={mobile.srcSet} sizes={mobile.sizes} width={970} height={1800} />
      {/* eslint-disable-next-line jsx-a11y/alt-text -- alt fourni par getImageProps */}
      <img {...desktop} />
    </picture>
  );
}

/** Vignette (rarement utilisée : NextLine s'affiche d'habitude dans la fenêtre « site en direct »). */
export function NextLineSite({ locale, cover = false }: { locale: Locale; cover?: boolean }) {
  return (
    <Shot
      tone="light"
      src={`${DIR}/accueil.webp`}
      width={1376}
      height={868}
      cover={cover}
      sizes={cover ? "(max-width: 860px) 90vw, 50vw" : "(max-width: 860px) 100vw, 1100px"}
      bar="nextline.ch"
      alt={homeAlt(locale)}
    />
  );
}

/** Étude de cas : l'offre de lancement et le sur-mesure, côte à côte, sur nextline.ch. */
export function NextLineOffer({ locale }: { locale: Locale }) {
  const fr = locale === "fr";
  return (
    <Shot
      tone="light"
      src={`${DIR}/offre.webp`}
      width={1308}
      height={739}
      sizes="(max-width: 860px) 100vw, 1100px"
      bar={fr ? "nextline.ch — Tarifs" : "nextline.ch — Pricing"}
      alt={
        fr
          ? "Section Tarifs de nextline.ch, « Deux façons de travailler avec nous » : l'offre de lancement à CHF 100.– par mois (prix bloqué à vie, modifications incluses, sans engagement, site et domaine au client) et le projet sur mesure, sur devis."
          : "Pricing section of nextline.ch, “two ways to work with us”: the CHF 100/month launch offer (price locked for life, changes included, no commitment, site and domain owned by the client) and the fully custom project, on quote."
      }
    />
  );
}

/** Étude de cas : les quatre engagements techniques affichés sur nextline.ch. */
export function NextLineStack({ locale }: { locale: Locale }) {
  const fr = locale === "fr";
  return (
    <Shot
      tone="light"
      src={`${DIR}/technique.webp`}
      width={1308}
      height={484}
      sizes="(max-width: 860px) 100vw, 1100px"
      bar={fr ? "nextline.ch — Savoir-faire technique" : "nextline.ch — Technical know-how"}
      alt={
        fr
          ? "Section « Un beau site, et ce qu'il y a sous le capot » de nextline.ch : quatre engagements, Rapide, Référencé, Accessible et Sécurisé."
          : "The “a beautiful site, and what's under the bonnet” section of nextline.ch: four commitments, fast, search-optimised, accessible and secure."
      }
    />
  );
}

/** Étude de cas : l'accueil de nextline.ch sur téléphone, avec sa barre d'appel fixe. */
export function NextLineMobile({ locale }: { locale: Locale }) {
  const fr = locale === "fr";
  return (
    <div className="nl-phone">
      <PhoneFrame tone="light">
        <Image
          src={`${DIR}/accueil-mobile.webp`}
          width={970}
          height={1800}
          sizes="20rem"
          alt={
            fr
              ? "L'accueil de nextline.ch sur téléphone : le titre, les deux boutons, « Florent et Maxim, vos deux interlocuteurs » et, en bas, une barre fixe « Site pro dès CHF 100.–/mois · Réserver un appel »."
              : "The nextline.ch home page on a phone: the headline, the two buttons, “Florent and Maxim, your two contacts” and, at the bottom, a sticky bar to book a call."
          }
        />
      </PhoneFrame>
    </div>
  );
}
