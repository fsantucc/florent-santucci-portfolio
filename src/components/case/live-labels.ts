import type { Dictionary } from "@/content/dictionaries/fr";
import type { LiveSiteLabels } from "./LiveSite";

/** Textes de la fenêtre « site en direct » (LiveSite), dans la langue de la page. */
export function liveSiteLabels(t: Dictionary): LiveSiteLabels {
  return {
    title: t.casePage.liveTitle,
    badge: t.casePage.liveBadge,
    badgeStatic: t.casePage.liveBadgeStatic,
    load: t.casePage.liveLoad,
    scroll: t.casePage.liveScroll,
    open: t.casePage.liveOpen,
    hint: t.casePage.liveHint,
    hintStatic: t.casePage.liveHintStatic,
    external: t.common.external,
  };
}
