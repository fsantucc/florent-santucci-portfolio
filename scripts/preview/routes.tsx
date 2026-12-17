import { SiteShell } from "@/components/layout/SiteShell";
import { NotFoundView } from "@/components/pages/NotFoundView";
import type { Locale } from "@/lib/i18n";
import { allPaths, renderResolved, resolve } from "@/lib/router";

export interface PreviewRoute {
  path: string;
  locale: Locale;
  element: () => React.ReactElement;
}

/** Hors-ligne : ni badges, ni site en direct, ni formulaire (aucune variable d'environnement). */
const ctxFor = () => ({});

export const previewRoutes: PreviewRoute[] = [
  ...allPaths().map(({ locale, path }) => {
    const resolved = resolve(locale, path)!;
    return {
      path: `/${[locale, ...path].join("/")}`,
      locale,
      element: () => (
        <SiteShell locale={locale}>
          {renderResolved(resolved, locale, ctxFor())}
        </SiteShell>
      ),
    };
  }),
  {
    path: "/fr/page-inexistante",
    locale: "fr" as Locale,
    element: () => (
      <SiteShell locale="fr">
        <NotFoundView />
      </SiteShell>
    ),
  },
];
