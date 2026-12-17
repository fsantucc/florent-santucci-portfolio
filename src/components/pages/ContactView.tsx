import { ContactForm } from "@/components/contact/ContactForm";
import { Availability } from "@/components/ui/Availability";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { PageHead } from "@/components/ui/PageHead";
import { getDictionary } from "@/content/dictionaries";
import { site } from "@/content/site";
import type { Locale } from "@/lib/i18n";
import { href } from "@/lib/routes";

export function ContactView({
  locale,
  formEnabled = false,
}: {
  locale: Locale;
  /** Les variables Resend sont configurées (lib/contact-config) : sinon, pas de formulaire. */
  formEnabled?: boolean;
}) {
  const t = getDictionary(locale);
  const c = t.contactPage;
  return (
    <>
      <PageHead title={c.title} intro={formEnabled ? c.lead : c.leadNoForm}>
        <Availability locale={locale} className="page-head__availability" />
      </PageHead>
      <section className="section contact-page">
        <div className="container grid contact-page__grid">
          {/* Un projet de site : NextLine d'abord */}
          <section className="contact-nl night" aria-labelledby="contact-nl-title">
            <div className="contact-nl__text">
              <p className="label">NextLine</p>
              <h2 id="contact-nl-title" className="contact-nl__title">
                {c.nextline.label}
              </h2>
              <p className="contact-nl__body">{c.nextline.body}</p>
            </div>
            <div className="contact-nl__actions">
              <a href={site.nextlineCall} className="btn" target="_blank" rel="noopener">
                {c.nextline.cta} <span className="btn__arrow" aria-hidden="true">↗</span>
                <span className="sr-only"> ({t.common.external})</span>
              </a>
              <a href={site.nextline} className="link mono" target="_blank" rel="noopener">
                {c.nextline.site} ↗<span className="sr-only"> ({t.common.external})</span>
              </a>
            </div>
          </section>

          <aside className={`contact-page__aside${formEnabled ? "" : " contact-page__aside--wide"}`}>
            <div className="contact-page__mail">
              <h2 className="label">{c.otherLabel}</h2>
              <p className="contact-page__email">
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </p>
              <CopyEmail email={site.email} copy={t.common.copy} copied={t.common.copied} />
            </div>

            <div className="contact-page__elsewhere">
              <h2 className="label">{c.elsewhere}</h2>
              <ul className="contact-page__links" role="list">
                {site.social.linkedin && (
                  <li>
                    <a href={site.social.linkedin} target="_blank" rel="noopener me" className="link">
                      LinkedIn ↗<span className="sr-only"> ({t.common.external})</span>
                    </a>
                  </li>
                )}
                {site.social.github && (
                  <li>
                    <a href={site.social.github} target="_blank" rel="noopener me" className="link">
                      GitHub ↗<span className="sr-only"> ({t.common.external})</span>
                    </a>
                  </li>
                )}
              </ul>
              <p className="mono muted contact-page__region">{site.region[locale]}</p>
            </div>
          </aside>

          {formEnabled && (
            <div className="contact-page__form">
              <ContactForm t={t.form} email={site.email} privacyHref={href(locale, "privacy")} />
            </div>
          )}
        </div>
      </section>
    </>
  );
}
