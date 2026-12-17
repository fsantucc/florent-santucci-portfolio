import type { VisualKey } from "@/content/types";
import type { Locale } from "@/lib/i18n";
import { AuroraHome, AuroraIdentity, AuroraMobile } from "./Aurora";
import { LocalFlowSerp, LocalFlowStructure } from "./LocalFlow";
import { NextLineMobile, NextLineOffer, NextLineSite, NextLineStack } from "./NextLine";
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
 * Visuels des projets : maquettes dessinées en HTML/CSS/SVG (unités em, container
 * queries) pour les concepts, vraies captures pour PyCraft et NextLine. Un même
 * composant sert de vignette et de grand visuel.
 */
export function ProjectVisual({ visual, locale, cover = false }: ProjectVisualProps) {
  const content = (() => {
    switch (visual) {
      case "nextline-site":
        return <NextLineSite locale={locale} cover={cover} />;
      case "nextline-offer":
        return <NextLineOffer locale={locale} />;
      case "nextline-stack":
        return <NextLineStack locale={locale} />;
      case "nextline-mobile":
        return <NextLineMobile locale={locale} />;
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
