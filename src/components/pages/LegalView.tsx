import { PageHead } from "@/components/ui/PageHead";
import { legal } from "@/content/legal";
import type { Locale } from "@/lib/i18n";

export function LegalView({ page, locale }: { page: keyof typeof legal; locale: Locale }) {
  const content = legal[page][locale];
  return (
    <>
      <PageHead title={content.title} />
      <section className="section legal">
        <div className="container grid">
          <p className="legal__updated mono muted">{content.updated}</p>
          <div className="legal__body">
            {content.sections.map((s) => (
              <section key={s.title} className="legal__section">
                <h2 className="h4">{s.title}</h2>
                {s.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
