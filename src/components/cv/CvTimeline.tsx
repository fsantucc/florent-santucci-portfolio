import { SectionHead } from "@/components/ui/SectionHead";
import { cv, type CvEntry, type CvLink } from "@/content/cv";
import { getDictionary } from "@/content/dictionaries";
import { getProject } from "@/content/projects";
import type { Locale } from "@/lib/i18n";
import { href } from "@/lib/routes";
import { CvTimelineRows, type TimelineKind, type TimelineRow } from "./CvTimelineRows";

/** Début de la frise. Les entrées terminées avant cette année n'y figurent pas. */
const START = 2020;

/**
 * "2023-12" → début ou fin du mois de décembre 2023.
 * Année seule : début → 1er janvier ; fin → fin d'année.
 */
function toYear(value: string, edge: "start" | "end"): number {
  const [year = 0, month] = value.split("-").map(Number);
  if (!month) return edge === "start" ? year : year + 1;
  return year + (edge === "start" ? month - 1 : month) / 12;
}

const pct = (n: number) => `${Math.round(n * 1000) / 1000}%`;

/** Liens d'une entrée, résolus côté serveur pour le composant client. */
function resolveLinks(links: CvLink[] = [], locale: Locale) {
  const t = getDictionary(locale);
  return links.flatMap((link) => {
    if (link.to === "case") {
      const project = getProject(link.slug);
      return project
        ? [{ href: href(locale, "work", link.slug), label: `${t.cvPage.caseLink} — ${project.content[locale].title}`, external: false }]
        : [];
    }
    if (link.to === "page") return [{ href: href(locale, link.key), label: link.label[locale], external: false }];
    return [{ href: link.url, label: link.label, external: true }];
  });
}

/**
 * Chronologie en barres horizontales, triées par date de début :
 * la signature « Tri » du site appliquée au parcours.
 * Un clic sur une ligne déplie « ce que j'y ai appris » (CvTimelineRows).
 * Les dates viennent de `span`, les apprentissages de `learned` (content/cv.ts).
 */
export function CvTimeline({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).cvPage;
  // Précision au mois : le rendu serveur et le navigateur calculent la même valeur.
  const today = new Date();
  const now = today.getFullYear() + (today.getMonth() + 0.5) / 12;
  const end = now + 0.6; // un peu d'air à droite pour la suite « en cours »
  const range = end - START;
  const at = (year: number) => ((year - START) / range) * 100;

  const sources: [TimelineKind, CvEntry[]][] = [
    ["experience", cv.experience],
    ["education", cv.education],
    ["other", cv.other],
  ];
  const rows: TimelineRow[] = sources
    .flatMap(([kind, entries]) =>
      entries.map((entry: CvEntry) => {
        const start = Math.max(toYear(entry.span[0], "start"), START);
        const live = entry.span[1] === null;
        const stop = live ? now : toYear(entry.span[1]!, "end");
        return { entry, kind, start, stop, live };
      }),
    )
    .filter((row) => row.stop > START)
    .sort((a, b) => a.start - b.start || a.stop - b.stop)
    .map(({ entry, kind, start, stop, live }) => ({
      id: entry.id,
      kind,
      short: entry.short[locale],
      title: entry.title[locale],
      org: entry.org,
      place: entry.place?.[locale],
      period: entry.period[locale],
      live,
      left: pct(at(start)),
      width: pct(Math.max(at(stop) - at(start), 0.9)),
      future: live ? { left: pct(at(now)), width: pct(100 - at(now)) } : undefined,
      // Période écrite au bout de la barre, ou avant elle si la barre touche « aujourd'hui »
      when: at(stop) < 72 ? { side: "after" as const, at: pct(at(stop)) } : { side: "before" as const, at: pct(100 - at(start)) },
      learned: (entry.learned ?? entry.points).map((line) => line[locale]),
      links: resolveLinks(entry.links, locale),
    }));

  // Années repères ; celle qui tomberait sur « aujourd'hui » est omise.
  const years: number[] = [];
  for (let y = START; y <= Math.floor(end); y++) if (Math.abs(y - now) > 0.25) years.push(y);

  return (
    <section className="section cvtl" aria-labelledby="cvtl-title">
      <div className="container">
        <SectionHead id="cvtl-title" label={t.timeline.label} title={t.timeline.title} aside={t.timeline.note} />

        <ul className="cvtl__legend mono" role="list">
          {(Object.keys(t.timeline.kinds) as TimelineKind[]).map((kind) => (
            <li key={kind}>
              <i className={`cvtl__swatch cvtl__swatch--${kind}`} aria-hidden="true" />
              {t.timeline.kinds[kind]}
            </li>
          ))}
          <li>
            <i className="cvtl__pulse cvtl__pulse--legend" aria-hidden="true" />
            {t.timeline.ongoing}
          </li>
        </ul>

        <div className="cvtl__chart" style={{ "--tl-now": pct(at(now)) } as React.CSSProperties}>
          <div className="cvtl__grid" aria-hidden="true">
            {years.map((y) => (
              <span key={y} className="cvtl__gridline" style={{ left: pct(at(y)) }} />
            ))}
            <span className="cvtl__nowline" />
          </div>

          <div className="cvtl__axis" aria-hidden="true">
            <span className="cvtl__axis-spacer" />
            <span className="cvtl__axis-track">
              {years.map((y) => (
                <span key={y} className={`cvtl__year${now - y < 1.3 ? " cvtl__year--near" : ""}`} style={{ left: pct(at(y)) }}>
                  <span className="cvtl__year-full">{y}</span>
                  <span className="cvtl__year-short">’{String(y).slice(2)}</span>
                </span>
              ))}
              <span className="cvtl__now-label" style={{ left: pct(at(now)) }}>
                {t.timeline.now}
              </span>
            </span>
          </div>

          <CvTimelineRows
            rows={rows}
            labels={{
              list: t.timeline.label,
              learned: t.timeline.learned,
              detail: t.timeline.detail,
              external: getDictionary(locale).common.external,
            }}
          />
        </div>
      </div>
    </section>
  );
}
