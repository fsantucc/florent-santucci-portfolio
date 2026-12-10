import { Archivo, IBM_Plex_Mono, Instrument_Sans, Instrument_Serif } from "next/font/google";

/**
 * Archivo (variable : largeur 62–125 %, graisse 100–900) — titres.
 * L'axe de largeur fait écho aux colonnes du tri et sert la typographie cinétique.
 */
export const display = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-display",
  display: "swap",
});

/** Instrument Serif — accroches éditoriales, en italique. */
export const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

/** Instrument Sans — texte courant. */
export const sans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  // Le texte courant s'affiche d'abord en police système (display: swap) :
  // on ne précharge que les polices visibles en grand en haut de page.
  preload: false,
});

/** IBM Plex Mono — métadonnées techniques, code. */
export const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
  preload: false,
});

export const fontVariables = [display.variable, serif.variable, sans.variable, mono.variable].join(" ");
