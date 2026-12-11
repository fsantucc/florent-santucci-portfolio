import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProject } from "@/content/projects";
import { findCertLogos } from "@/lib/cert-logos";
import { isCvAvailable } from "@/lib/cv-file";
import { isEmbeddable } from "@/lib/embeddable";
import { isLocale, otherLocale } from "@/lib/i18n";
import { allPaths, renderResolved, resolve } from "@/lib/router";
import { buildMetadata, personJsonLd, projectJsonLd } from "@/lib/seo";

type Params = Promise<{ locale: string; path?: string[] }>;

export function generateStaticParams() {
  // L'accueil (/fr, /en) correspond au catch-all optionnel sans segment.
  return allPaths().map(({ locale, path }) => (path.length ? { locale, path } : { locale }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, path } = await params;
  if (!isLocale(locale)) return {};
  const resolved = resolve(locale, path);
  return resolved ? buildMetadata(resolved, locale) : {};
}

export default async function Page({ params }: { params: Params }) {
  const { locale, path } = await params;
  if (!isLocale(locale)) notFound();
  const resolved = resolve(locale, path);
  if (!resolved) notFound();

  const jsonLd =
    resolved.kind === "case"
      ? projectJsonLd(resolved.slug, locale)
      : resolved.key === "home"
        ? personJsonLd(locale)
        : null;

  // Le vrai site (nextline.ch) s'affiche dans une iframe seulement s'il l'autorise
  // (en-têtes relus au plus toutes les heures) ; sinon, la fenêtre montre l'aperçu.
  const liveUrl =
    resolved.kind === "case"
      ? getProject(resolved.slug)?.liveUrl
      : resolved.key === "home" || resolved.key === "work"
        ? getProject("nextline")?.liveUrl
        : undefined;
  const liveEmbed = liveUrl ? await isEmbeddable(liveUrl) : false;

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      )}
      {renderResolved(resolved, locale, {
        cvAvailable: isCvAvailable(locale),
        cvOtherAvailable: isCvAvailable(otherLocale(locale)),
        certLogos: findCertLogos(),
        liveEmbed,
      })}
    </>
  );
}
