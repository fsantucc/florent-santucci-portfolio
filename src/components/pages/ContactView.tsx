import { ContactForm } from "@/components/contact/ContactForm";
import { Availability } from "@/components/ui/Availability";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { PageHead } from "@/components/ui/PageHead";
import { getDictionary } from "@/content/dictionaries";
import { site } from "@/content/site";
import type { Locale } from "@/lib/i18n";
import { href } from "@/lib/routes";

export function ContactView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return (
    <>
      <PageHead title={t.contactPage.title} intro={t.contactPage.lead}>
        <Availability locale={locale} className="page-head__availability" />
      </PageHead>
      <section className="section contact-page">
        <div className="container grid contact-page__grid">
          <aside className="contact-page__aside">
            <p className="label">{t.common.email}</p>
            <p className="contact-page__email">
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
            <CopyEmail email={site.email} copy={t.common.copy} copied={t.common.copied} />

            <p className="label contact-page__label">{t.contactPage.elsewhere}</p>
            <ul className="contact-page__links" role="list">
              {site.social.linkedin && (
                <li>
                  <a href={site.social.linkedin} target="_blank" rel="noopener me" className="link">
                    LinkedIn ↗
                  </a>
                </li>
              )}
              {site.social.github && (
                <li>
                  <a href={site.social.github} target="_blank" rel="noopener me" className="link">
                    GitHub ↗
                  </a>
                </li>
              )}
              <li>
                <a href={site.nextline} target="_blank" rel="noopener" className="link">
                  nextline.ch ↗<span className="sr-only"> ({t.common.external})</span>
                </a>
              </li>
            </ul>
            <p className="mono muted contact-page__region">{site.region[locale]}</p>
          </aside>
          <div className="contact-page__form">
            <ContactForm t={t.form} email={site.email} privacyHref={href(locale, "privacy")} />
          </div>
        </div>
      </section>
    </>
  );
}
