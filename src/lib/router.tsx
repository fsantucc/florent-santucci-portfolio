import { CaseStudyView } from "@/components/case/CaseStudyView";
import { HomeView } from "@/components/home/HomeView";
import { AboutView } from "@/components/pages/AboutView";
import { ContactView } from "@/components/pages/ContactView";
import { CvPrintView } from "@/components/pages/CvPrintView";
import { ExpertiseView } from "@/components/pages/ExpertiseView";
import { LegalView } from "@/components/pages/LegalView";
import { PlaygroundView } from "@/components/pages/PlaygroundView";
import { WorkView } from "@/components/work/WorkView";
import { getProject, projects } from "@/content/projects";
import { locales, type Locale } from "./i18n";
import { routeKeyFromSegment, routeKeys, routes, type RouteKey } from "./routes";

/**
 * Routeur unique du site : une seule route Next.js ([locale]/[[...path]])
 * résout toutes les URLs traduites. Utilisé aussi par le sitemap et le harnais
 * de prévisualisation, pour qu'il n'existe qu'une définition des pages.
 */

export type Resolved = { kind: "page"; key: RouteKey } | { kind: "case"; slug: string };

export function resolve(locale: Locale, segments: string[] = []): Resolved | null {
  if (segments.length === 0) return { kind: "page", key: "home" };
  const [first, second, ...rest] = segments;
  if (rest.length > 0 || !first) return null;
  const key = routeKeyFromSegment(locale, first);
  if (!key) return null;
  if (!second) return { kind: "page", key };
  if (key === "work" && getProject(second)) return { kind: "case", slug: second };
  return null;
}

/** Tous les chemins statiques (generateStaticParams + sitemap). */
export function allPaths(): { locale: Locale; path: string[] }[] {
  return locales.flatMap((locale) => [
    ...routeKeys.map((key) => ({ locale, path: key === "home" ? [] : [routes[key][locale]] })),
    ...projects.map((p) => ({ locale, path: [routes.work[locale], p.slug] })),
  ]);
}

export interface RenderContext {
  /** Le CV complet (PDF) existe dans /public/cv/ pour la langue de la page… */
  cvAvailable: boolean;
  /** … et pour l'autre langue (lien « Version anglaise » / « French version »). */
  cvOtherAvailable?: boolean;
  /** Badges de certification trouvés dans public/certifications/ (slug → chemin). */
  certLogos?: Record<string, string>;
  /** Le site en direct (liveUrl) accepte d'être affiché ici dans une iframe (voir lib/embeddable). */
  liveEmbed?: boolean;
  /** Les trois variables Resend sont présentes : le formulaire de contact peut envoyer. */
  contactFormEnabled?: boolean;
}

export function renderResolved(resolved: Resolved, locale: Locale, ctx: RenderContext): React.ReactElement {
  if (resolved.kind === "case") {
    return <CaseStudyView project={getProject(resolved.slug)!} locale={locale} liveEmbed={ctx.liveEmbed ?? false} />;
  }
  switch (resolved.key) {
    case "home":
      return <HomeView locale={locale} liveEmbed={ctx.liveEmbed ?? false} certLogos={ctx.certLogos ?? {}} />;
    case "work":
      return <WorkView locale={locale} liveEmbed={ctx.liveEmbed ?? false} />;
    case "about":
      return (
        <AboutView
          locale={locale}
          cvAvailable={ctx.cvAvailable}
          cvOtherAvailable={ctx.cvOtherAvailable ?? false}
          certLogos={ctx.certLogos ?? {}}
        />
      );
    case "expertise":
      return <ExpertiseView locale={locale} />;
    case "playground":
      return <PlaygroundView locale={locale} />;
    case "contact":
      return <ContactView locale={locale} formEnabled={ctx.contactFormEnabled ?? false} />;
    case "legal":
    case "privacy":
    case "accessibility":
      return <LegalView page={resolved.key} locale={locale} />;
    case "cvPdf":
      return <CvPrintView locale={locale} cvAvailable={ctx.cvAvailable} />;
  }
}
