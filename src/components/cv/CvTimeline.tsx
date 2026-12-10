import { SectionHead } from "@/components/ui/SectionHead";
import { cv, type CvEntry } from "@/content/cv";
import { getDictionary } from "@/content/dictionaries";
import type { Locale } from "@/lib/i18n";

type Kind = "experience" | "education" | "other";

/** Début de la frise. Les entrées terminées avant cette année n'y figurent pas. */
const START = 2020;

/** "2023" → 2023.0 · "2023-12" → début ou fin du mois de décembre 2023. */
function toYear(value: string, edge: "start" | "end"): number {
  const [year = 0, month] = value.split("-").map(Number);
  if (!month) return year;
  return year + (edge === "start" ? month - 1 : month) / 12;
}

const pct = (n: number) => `${Math.round(n * 1000) / 1000}%`;

/**
 * Chronologie en barres horizontales, triées par date de début :
 * la signature « Tri » du site appliquée au parcours.
 * Les dates viennent de `span` dans content/cv.ts.
 */
export function CvTimeline({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).cvPage;
  // Précision au mois : le rendu serveur et le navigateur calculent la même valeur.
  const today = new Date();
  const now = today.getFullYear() + (today.getMonth() + 0.5) / 12;
  const end = now + 0.6; // un peu d'air à droite pour la suite « en cours »
  const range = end - START;
  const at = (year: number) => ((year - START) / range) * 100;

  const sources: [Kind, CvEntry[]][] = [
    ["experience", cv.experience],
    ["education", cv.education],
    ["other", cv.other],
  ];
  const rows = sources
    .flatMap(([kind, entries]) =>
      entries.map((entry) => {
        const start = toYear(entry.span[0], "start");
        const live = entry.span[1] === null;
        const stop = live ? now : toYear(entry.span[1]!, "end");
        return { entry, kind, start: Math.max(start, START), stop, live };
      }),
    )
    .filter((row) => row.stop > START)
    .sort((a, b) => a.start - b.start || a.stop - b.stop);

  // Années repères ; celle qui tomberait sur « aujourd'hui » est omise.
  const years: number[] = [];
  for (let y = START; y <= Math.floor(end); y++) if (Math.abs(y - now) > 0.25) years.push(y);

  return (
    <section className="section cvtl" aria-labelledby="cvtl-title">
      <div className="container">
        <SectionHead id="cvtl-title" label={t.timeline.label} title={t.timeline.title} aside={t.timeline.note} />

        <ul className="cvtl__legend mono" role="list">
          {(Object.keys(t.timeline.kinds) as Kind[]).map((kind) => (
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

        <div
          className="cvtl__chart"
          style={{ "--tl-now": pct(at(now)) } as React.CSSProperties}
        >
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

          <ol className="cvtl__rows" role="list" aria-label={t.timeline.label}>
            {rows.map(({ entry, kind, start, stop, live }, i) => (
              <li
                key={entry.id}
                className={`cvtl__row cvtl__row--${kind}`}
                data-reveal
                style={{ "--i": i } as React.CSSProperties}
              >
                <a className="cvtl__label" href={`#cv-${entry.id}`}>
                  <span className="cvtl__role">{entry.short[locale]}</span>
                  <span className="cvtl__org mono">
                    {entry.org}
                    <span className="cvtl__org-period"> · {entry.period[locale]}</span>
                  </span>
                </a>
                <span className="cvtl__track" aria-hidden="true">
                  <span
                    className={`cvtl__bar${live ? " cvtl__bar--live" : ""}`}
                    style={{ left: pct(at(start)), width: pct(Math.max(at(stop) - at(start), 0.9)) }}
                  >
                    {live && <i className="cvtl__pulse" />}
                  </span>
                  {live && <span className="cvtl__future" style={{ left: pct(at(now)), width: pct(100 - at(now)) }} />}
                  {/* Période écrite au bout de la barre (ou avant elle, si la barre touche « aujourd'hui ») */}
                  {at(stop) < 72 ? (
                    <span className="cvtl__when" style={{ left: `calc(${pct(at(stop))} + 0.7rem)` }}>
                      {entry.period[locale]}
                    </span>
                  ) : (
                    <span className="cvtl__when cvtl__when--before" style={{ right: `calc(${pct(100 - at(start))} + 0.7rem)` }}>
                      {entry.period[locale]}
                    </span>
                  )}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
