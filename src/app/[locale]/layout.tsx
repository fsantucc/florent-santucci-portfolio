import type { Metadata, Viewport } from "next";
import { motionFlagScript, SiteShell } from "@/components/layout/SiteShell";
import { site } from "@/content/site";
import { isCvAvailable } from "@/lib/cv-file";
import { fontVariables } from "@/lib/fonts";
import { locales, toLocale } from "@/lib/i18n";
import "@/styles/index.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s — ${site.name}` },
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#edebe6",
  colorScheme: "light",
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{ children: React.ReactNode; params: Promise<{ locale: string }> }>) {
  // Une langue inconnue (ex. /xyz) est rendue en français ; la page appelle notFound().
  const locale = toLocale((await params).locale);
  return (
    // data-scroll-behavior : le défilement fluide (base.css) sert aux ancres de la page ;
    // Next.js le coupe pendant un changement de page, qui s'ouvre donc toujours en haut.
    <html
      lang={locale === "fr" ? "fr-CH" : "en"}
      className={fontVariables}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionFlagScript }} />
      </head>
      <body>
        <SiteShell locale={locale} cvAvailable={isCvAvailable()}>
          {children}
        </SiteShell>
      </body>
    </html>
  );
}
