import type { Dictionary } from "@/content/dictionaries/fr";
import type { Locale } from "@/lib/i18n";
import { captureDate } from "@/components/visuals/NextLine";
import type { LiveSiteLabels } from "./LiveSite";

/** Textes de la fenêtre « site en direct » (LiveSite), dans la langue de la page. */
export function liveSiteLabels(t: Dictionary, locale: Locale): LiveSiteLabels {
  const date = captureDate(locale);
  return {
    title: t.casePage.liveTitle,
    badge: t.casePage.liveBadge,
    badgeStatic: t.casePage.liveBadgeStatic,
    load: t.casePage.liveLoad,
    open: t.casePage.liveOpen,
    hint: t.casePage.liveHint,
    hintPoster: t.casePage.liveHintPoster.replace("{date}", date),
    hintStatic: t.casePage.liveHintStatic.replace("{date}", date),
    external: t.common.external,
  };
}
