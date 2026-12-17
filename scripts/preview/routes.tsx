import { SiteShell } from "@/components/layout/SiteShell";
import { NotFoundView } from "@/components/pages/NotFoundView";
import { otherLocale, type Locale } from "@/lib/i18n";
import { allPaths, renderResolved, resolve } from "@/lib/router";

export interface PreviewRoute {
  path: string;
  locale: Locale;
  element: () => React.ReactElement;
}

/** Comme en production : le CV se télécharge si le PDF est dans public/cv/ (vérifié par build.mjs). */
const cvFiles: Partial<Record<Locale, boolean>> = JSON.parse(process.env.PREVIEW_CV ?? "{}");
const ctxFor = (locale: Locale) => ({
  cvAvailable: Boolean(cvFiles[locale]),
  cvOtherAvailable: Boolean(cvFiles[otherLocale(locale)]),
});

export const previewRoutes: PreviewRoute[] = [
  ...allPaths().map(({ locale, path }) => {
    const resolved = resolve(locale, path)!;
    return {
      path: `/${[locale, ...path].join("/")}`,
      locale,
      element: () => (
        <SiteShell locale={locale}>
          {renderResolved(resolved, locale, ctxFor(locale))}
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
