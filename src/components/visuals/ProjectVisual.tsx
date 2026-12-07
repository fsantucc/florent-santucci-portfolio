import type { VisualKey } from "@/content/types";
import type { Locale } from "@/lib/i18n";
import { AuroraHome, AuroraIdentity, AuroraMobile } from "./Aurora";
import { LocalFlowSerp, LocalFlowStructure } from "./LocalFlow";
import { NextLineOffer, NextLineSite, NextLineStack } from "./NextLine";
import { NexusDashboard } from "./NexusDashboard";
import { NexusSystem } from "./NexusSystem";
import { PycraftInterface, PycraftMap, PycraftScenes } from "./PyCraft";
import { PyraFlow, PyraTerminal } from "./Pyra";

interface ProjectVisualProps {
  visual: VisualKey;
  locale: Locale;
  /** Vignette : pas d'interaction, rendu décoratif. */
  cover?: boolean;
}

/**
 * Tous les visuels sont dessinés en HTML/CSS/SVG en unités em et s'adaptent à
 * la largeur de leur conteneur (container queries) : un même composant sert de
 * vignette et de grand visuel.
 */
export function ProjectVisual({ visual, locale, cover = false }: ProjectVisualProps) {
  const content = (() => {
    switch (visual) {
      case "nextline-site":
        return <NextLineSite />;
      case "nextline-offer":
        return <NextLineOffer />;
      case "nextline-stack":
        return <NextLineStack />;
      case "pycraft-interface":
        return <PycraftInterface locale={locale} cover={cover} />;
      case "pycraft-scenes":
        return <PycraftScenes locale={locale} />;
      case "pycraft-map":
        return <PycraftMap locale={locale} />;
      case "aurora-identity":
        return <AuroraIdentity />;
      case "aurora-home":
        return <AuroraHome />;
      case "aurora-mobile":
        return <AuroraMobile />;
      case "localflow-serp":
        return <LocalFlowSerp />;
      case "localflow-structure":
        return <LocalFlowStructure />;
      case "nexus-dashboard":
        return <NexusDashboard locale={locale} interactive={!cover} />;
      case "nexus-system":
        return <NexusSystem locale={locale} />;
      case "pyra-flow":
        return <PyraFlow />;
      case "pyra-terminal":
        return <PyraTerminal />;
    }
  })();

  return (
    <div className={`pv pv--${visual}${cover ? " pv--cover" : ""}`} {...(cover ? { "aria-hidden": true, inert: true } : {})}>
      <div className="pv__inner">{content}</div>
    </div>
  );
}
