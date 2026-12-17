import localFont from "next/font/local";

/**
 * Polices auto-hébergées (src/fonts/, licence SIL Open Font License — fichiers OFL-*.txt).
 * Mêmes fichiers que Google Fonts, sous-ensemble latin : le build ne dépend plus
 * de fonts.googleapis.com, et aucune requête ne part vers Google au chargement.
 */

/**
 * Archivo (variable : largeur 62–125 %, graisse 100–900) — titres.
 * L'axe de largeur fait écho aux colonnes du tri et sert la typographie cinétique.
 */
export const display = localFont({
  src: "../fonts/archivo-variable.woff2",
  weight: "100 900",
  variable: "--font-display",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
});

/** Instrument Serif — accroches éditoriales, en italique. */
export const serif = localFont({
  src: [
    { path: "../fonts/instrument-serif-400.woff2", weight: "400", style: "normal" },
    { path: "../fonts/instrument-serif-400-italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-serif",
  display: "swap",
});

/** Instrument Sans (variable, graisse 400–700) — texte courant. */
export const sans = localFont({
  src: "../fonts/instrument-sans-variable.woff2",
  weight: "400 700",
  variable: "--font-sans",
  display: "swap",
  // Le texte courant s'affiche d'abord en police système (display: swap) :
  // on ne précharge que les polices visibles en grand en haut de page.
  preload: false,
});

/** IBM Plex Mono — métadonnées techniques, code. */
export const mono = localFont({
  src: [
    { path: "../fonts/ibm-plex-mono-400.woff2", weight: "400", style: "normal" },
    { path: "../fonts/ibm-plex-mono-500.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-mono",
  display: "swap",
  preload: false,
});

export const fontVariables = [display.variable, serif.variable, sans.variable, mono.variable].join(" ");
