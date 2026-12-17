import { CvDocument } from "@/components/cv/CvDocument";
import { PageHead } from "@/components/ui/PageHead";
import { getDictionary } from "@/content/dictionaries";
import { site } from "@/content/site";
import type { Locale } from "@/lib/i18n";

/**
 * Page technique (/fr/cv-pdf, /en/cv-pdf) : le CV complet mis en page pour l'impression.
 * Ni liée ni indexée. `npm run cv:pdf` l'imprime en PDF dans public/cv/ (README).
 * À l'écran, une simple notice ; à l'impression, seules les deux feuilles A4 restent.
 */
export function CvPrintView({ locale, cvAvailable }: { locale: Locale; cvAvailable: boolean }) {
  const t = getDictionary(locale).cvPrint;
  return (
    <div className="cvp">
      <PageHead title={t.title} intro={t.body}>
        {cvAvailable && (
          <p className="page-head__actions">
            <a href={site.cvFile[locale]} className="btn" download>
              {t.download} <span className="btn__arrow btn__arrow--down" aria-hidden="true">↓</span>
            </a>
          </p>
        )}
      </PageHead>
      <CvDocument locale={locale} />
    </div>
  );
}
