"use client";

import { Fragment, useId, useState } from "react";
import type { BidDecision, SeaVisual as SeaVisualName, SeaVisuals, TimeRange } from "@/content/experiences/types";
import type { Locale } from "@/lib/i18n";
import { Marked, NB, chf, formatNumber, intlTag, pad, vars } from "./shared";

/**
 * Les onze visuels de l'expérience SEA : même atelier fictif que la méthode SEO, un seul
 * mois de campagne raconté de bout en bout. Univers « acquisition » : précision, cibles,
 * budgets, flux. HTML et SVG seulement ; pièces communes dans ./shared.tsx.
 */

export function SeaVisual({ name, data, locale }: { name: SeaVisualName; data: SeaVisuals; locale: Locale }) {
  switch (name) {
    case "business":
      return <Business d={data.business} locale={locale} />;
    case "ads":
      return <Ads d={data.ads} />;
    case "bids":
      return <Bids d={data.bids} locale={locale} />;
    case "structure":
      return <Structure d={data.structure} />;
    case "targeting":
      return <Targeting d={data.targeting} />;
    case "adPreview":
      return <AdPreview d={data.adPreview} />;
    case "landing":
      return <Landing d={data.landing} locale={locale} />;
    case "budget":
      return <Budget d={data.budget} locale={locale} />;
    case "tracking":
      return <Tracking d={data.tracking} />;
    case "optimize":
      return <Optimize d={data.optimize} />;
    case "profit":
      return <Profit d={data.profit} locale={locale} />;
  }
}

const percent = (locale: Locale, value: number, digits = 0) =>
  new Intl.NumberFormat(intlTag(locale), { style: "percent", maximumFractionDigits: digits }).format(value);

function Tick() {
  return <span className="xv-tick" aria-hidden="true" />;
}

/* ── 01 · Business : ce que rapporte chaque service ──────────────────── */

function Business({ d, locale }: { d: SeaVisuals["business"]; locale: Locale }) {
  const max = Math.max(...d.services.map((s) => s.basket));
  return (
    <div className="xv-biz">
      <div className="xv-biz__services">
        <div className="xv-biz__head">
          <p className="xv-heading">{d.servicesLabel}</p>
          <p className="xv-biz__legend" aria-hidden="true">
            <span className="is-basket">{d.basketLabel}</span>
            <span className="is-margin">{d.marginLabel}</span>
          </p>
        </div>
        <ul role="list">
          {d.services.map((s, i) => (
            <li key={s.name} style={vars({ "--i": i, "--w": s.basket / max, "--m": s.margin })}>
              <span className="xv-biz__name">{s.name}</span>
              <span className="xv-biz__bar" aria-hidden="true">
                <i />
              </span>
              <span className="xv-biz__nums">
                <b>{chf(locale, s.basket)}</b>
                <span>
                  {d.marginLabel} {percent(locale, s.margin)}
                </span>
              </span>
            </li>
          ))}
        </ul>
        <p className="xv-biz__value">
          <span className="xv-k">{d.valueLabel}</span>
          {d.value}
        </p>
      </div>
      <div className="xv-biz__goals">
        <p className="xv-heading">{d.goalsLabel}</p>
        <dl>
          {d.goals.map((g, i) => (
            <div key={g.label} style={vars({ "--i": i })}>
              <dt>{g.label}</dt>
              <dd>
                <b>{g.value}</b>
                {g.note && <span>{g.note}</span>}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

/* ── 02 · Concurrence : trois annonces face à la nôtre ───────────────── */

function Ads({ d }: { d: SeaVisuals["ads"] }) {
  return (
    <div className="xv-ads">
      <ol className="xv-ads__list" role="list">
        {d.ads.map((ad, i) => (
          <li key={ad.url} className={`xv-ad${ad.ours ? " is-ours" : ""}`} style={vars({ "--i": i })}>
            <div className="xv-ad__body">
              <p className="xv-ad__who">
                {ad.who}
                {ad.ours && <span className="xv-ad__flag">{d.oursLabel}</span>}
              </p>
              <p className="xv-ad__meta">
                <b>{d.sponsored}</b> · {ad.url}
              </p>
              <p className="xv-ad__title">
                <Marked text={ad.title} />
              </p>
              <p className="xv-ad__desc">
                <Marked text={ad.desc} />
              </p>
            </div>
            <ul className="xv-ad__tags" role="list">
              {ad.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
      <p className="xv-callout xv-callout--accent">{d.note}</p>
    </div>
  );
}

/* ── 03 · Mots-clés : où mettre chaque franc ─────────────────────────── */

const decisionClass: Record<BidDecision, string> = {
  priority: "xv-tag--local",
  test: "xv-tag--compare",
  seo: "xv-tag--seo",
  exclude: "xv-tag--off",
};

function Bids({ d, locale }: { d: SeaVisuals["bids"]; locale: Locale }) {
  const max = Math.max(...d.rows.map((r) => r.cpc));
  return (
    <div className="xv-bids">
      <div className="xv-scroll">
        <table className="xv-table xv-bids__table">
          <thead>
            <tr>
              <th scope="col">{d.query}</th>
              <th scope="col" className="xv-bids__wide">
                {d.type}
              </th>
              <th scope="col" className="xv-bids__wide xv-kw__num">
                {d.volume}
              </th>
              <th scope="col">{d.cpc}</th>
              <th scope="col">{d.decision}</th>
            </tr>
          </thead>
          <tbody>
            {d.rows.map((row, i) => (
              <tr key={row.query} className={`is-${row.decision}`} style={vars({ "--i": i })}>
                <th scope="row">
                  <span className="xv-kw__q">{row.query}</span>
                  {row.gloss && <span className="xv-kw__gloss">{row.gloss}</span>}
                  {/* Petit écran : type et volume passent sous la requête */}
                  <span className="xv-bids__inline">
                    {row.type} · {formatNumber(locale, row.volume)}
                  </span>
                </th>
                <td className="xv-bids__wide">{row.type}</td>
                <td className="xv-bids__wide xv-kw__num">{formatNumber(locale, row.volume)}</td>
                <td>
                  <span className="xv-bids__cpc" style={vars({ "--v": row.cpc / max })}>
                    {chf(locale, row.cpc, 2)}
                  </span>
                </td>
                <td>
                  <span className={`xv-tag ${decisionClass[row.decision]}`}>{row.decisionLabel}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="xv-note">{d.note}</p>
    </div>
  );
}

/* ── 04 · Structure : compte → campagnes → groupes → mots-clés ───────── */

function Structure({ d }: { d: SeaVisuals["structure"] }) {
  const [c, setC] = useState(0);
  const [g, setG] = useState(0);
  const campaign = d.campaigns[c] ?? d.campaigns[0];
  const group = campaign?.groups[g] ?? campaign?.groups[0];
  if (!campaign || !group) return null;
  return (
    <div className="xv-tree">
      <div className="xv-tree__cols">
        <div className="xv-col xv-col--account">
          <p className="xv-col__head">{d.columns[0]}</p>
          <span className="xv-col__item is-fixed">{d.account}</span>
        </div>
        <div className="xv-col">
          <p className="xv-col__head">{d.columns[1]}</p>
          <ul role="list">
            {d.campaigns.map((cp, i) => (
              <li key={cp.name}>
                <button
                  type="button"
                  className="xv-col__item"
                  aria-pressed={i === c}
                  onClick={() => {
                    setC(i);
                    setG(0);
                  }}
                >
                  {cp.name}
                  <span className="xv-col__count" aria-hidden="true">
                    {cp.groups.length}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="xv-col" key={`g${c}`}>
          <p className="xv-col__head">{d.columns[2]}</p>
          <ul role="list">
            {campaign.groups.map((gr, i) => (
              <li key={gr.name}>
                <button type="button" className="xv-col__item" aria-pressed={i === g} onClick={() => setG(i)}>
                  {gr.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="xv-col xv-col--detail" key={`d${c}-${g}`} aria-live="polite">
          <p className="xv-col__head">{d.columns[3]}</p>
          <p className="xv-k">{d.keywordsLabel}</p>
          <ul role="list" className="xv-col__kw">
            {group.keywords.map((k) => (
              <li key={k}>
                <code>{k}</code>
              </li>
            ))}
          </ul>
          <p className="xv-k">{d.adLabel}</p>
          <p className="xv-col__ad">{group.ad}</p>
        </div>
      </div>
      <dl className="xv-tree__meta">
        <div>
          <dt>{d.goalLabel}</dt>
          <dd>{campaign.goal}</dd>
        </div>
        <div>
          <dt>{d.zoneLabel}</dt>
          <dd>{campaign.zone}</dd>
        </div>
      </dl>
      <p className="xv-note">{d.matchNote}</p>
    </div>
  );
}

/* ── 05 · Ciblage : qui cherche, et quand ────────────────────────────── */

const inRange = (r: TimeRange, day: number, hour: number) => r.days.includes(day) && hour >= r.from && hour < r.to;

function Targeting({ d }: { d: SeaVisuals["targeting"] }) {
  const id = useId();
  const [sel, setSel] = useState(0);
  const segment = d.segments[sel] ?? d.segments[0];
  if (!segment) return null;
  return (
    <div className="xv-target">
      <div className="xv-target__segments">
        <p className="xv-k" id={`${id}-seg`}>
          {d.segmentsLabel}
        </p>
        <div className="xv-chips" role="group" aria-labelledby={`${id}-seg`}>
          {d.segments.map((s, i) => (
            <button key={s.name} type="button" aria-pressed={i === sel} onClick={() => setSel(i)}>
              {s.name}
              <span>{s.campaign}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="xv-target__schedule">
        <p className="xv-k">{d.scheduleLabel}</p>
        <div className="xv-sched" aria-hidden="true" style={vars({ "--cols": d.hours.length })}>
          <span />
          {d.hours.map((h) => (
            <span key={h} className="xv-sched__hour">
              {h % 3 === 1 ? h : ""}
            </span>
          ))}
          {d.days.map((day, di) => (
            <Fragment key={day}>
              <span className="xv-sched__day">{day}</span>
              {d.hours.map((h) => {
                const active = inRange(d.active, di, h);
                const demand = segment.peaks.some((p) => inRange(p, di, h));
                return <i key={h} className={`${active ? "is-active" : ""}${demand ? " is-demand" : ""}`} />;
              })}
            </Fragment>
          ))}
        </div>
        <p className="xv-sched__legend" aria-hidden="true">
          <span className="is-active">{d.activeLabel}</span>
          <span className="is-demand">{d.demandLabel}</span>
          <span className="is-missed">{d.missedLabel}</span>
        </p>
        <p className="xv-callout xv-callout--accent" aria-live="polite">
          {segment.insight}
        </p>
      </div>
      <dl className="xv-target__settings">
        {d.settings.map((s) => (
          <div key={s.label}>
            <dt>{s.label}</dt>
            <dd>{s.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/* ── 06 · Annonces : une annonce responsive, assemblée ───────────────── */

const length = (text: string) => [...text].length;

function AdPreview({ d }: { d: SeaVisuals["adPreview"] }) {
  const [k, setK] = useState(0);
  const combo = d.combos[k % d.combos.length] ?? d.combos[0];
  if (!combo) return null;
  const title = combo.h.map((i) => d.headlines[i]).join(" · ");
  return (
    <div className="xv-build">
      <div className="xv-build__assets">
        <p className="xv-k">{d.headlinesLabel}</p>
        <ul className="xv-build__list" role="list">
          {d.headlines.map((h, i) => (
            <li key={h} className={combo.h.includes(i) ? "is-used" : undefined}>
              <span>{h}</span>
              <span className="xv-build__count" style={vars({ "--c": length(h) / 30 })}>
                {length(h)}/30
              </span>
            </li>
          ))}
        </ul>
        <p className="xv-k">{d.descriptionsLabel}</p>
        <ul className="xv-build__list" role="list">
          {d.descriptions.map((t, i) => (
            <li key={t} className={combo.d === i ? "is-used" : undefined}>
              <span>{t}</span>
              <span className="xv-build__count" style={vars({ "--c": length(t) / 90 })}>
                {length(t)}/90
              </span>
            </li>
          ))}
        </ul>
        <p className="xv-build__assetline">
          <span className="xv-k">{d.sitelinksLabel}</span>
          {d.sitelinks.join(" · ")}
        </p>
        <p className="xv-build__assetline">
          <span className="xv-k">{d.calloutsLabel}</span>
          {d.callouts.join(" · ")}
        </p>
      </div>
      <div className="xv-build__preview">
        <p className="xv-k">{d.previewLabel}</p>
        <div className="xv-serp-ad" key={k}>
          <p className="xv-ad__meta">
            <b>{d.sponsored}</b> · {d.url}
          </p>
          <p className="xv-serp-ad__title">{title}</p>
          <p className="xv-ad__desc">{d.descriptions[combo.d]}</p>
          <p className="xv-serp-ad__callouts">{d.callouts.join(" · ")}</p>
          <ul className="xv-serp-ad__links" role="list">
            {d.sitelinks.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </div>
        <button type="button" className="xv-btn" onClick={() => setK((n) => n + 1)}>
          {d.shuffle} <span aria-hidden="true">→</span>
        </button>
        <p className="xv-note">{d.limits}</p>
      </div>
    </div>
  );
}

/* ── 07 · Landing : de l'annonce au rendez-vous ──────────────────────── */

function Landing({ d, locale }: { d: SeaVisuals["landing"]; locale: Locale }) {
  const first = d.funnel[0]?.value ?? 1;
  const last = d.funnel[d.funnel.length - 1]?.value ?? 0;
  return (
    <div className="xv-land">
      <ol className="xv-land__path" role="list">
        <li style={vars({ "--i": 0 })}>
          <span className="xv-k">{d.stages[0]}</span>
          <div className="xv-land__box xv-land__ad">{d.adTitle}</div>
        </li>
        <li style={vars({ "--i": 1 })}>
          <span className="xv-k">{d.stages[1]}</span>
          <div className="xv-land__box xv-land__page">
            <b>{d.pageTitle}</b>
            <span>{d.pagePrice}</span>
            <span>{d.pageProof}</span>
          </div>
        </li>
        <li style={vars({ "--i": 2 })}>
          <span className="xv-k">{d.stages[2]}</span>
          <div className="xv-land__box xv-land__form">
            {d.formFields.map((f) => (
              <span key={f} className="xv-land__field">
                {f}
              </span>
            ))}
            <span className="xv-land__cta">{d.formCta}</span>
          </div>
        </li>
        <li style={vars({ "--i": 3 })}>
          <span className="xv-k">{d.stages[3]}</span>
          <div className="xv-land__box xv-land__done">
            <Tick />
            {d.confirm}
          </div>
        </li>
      </ol>
      <div className="xv-land__bottom">
        <div className="xv-land__funnel">
          {d.funnel.map((f, i) => (
            <p key={f.label} style={vars({ "--w": f.value / first, "--i": i })}>
              <span className="xv-land__bar" aria-hidden="true" />
              <b>{formatNumber(locale, f.value)}</b> {f.label}
            </p>
          ))}
          <p className="xv-land__rate">
            <b>{percent(locale, last / first, 1)}</b> {d.rateLabel}
          </p>
        </div>
        <div className="xv-land__checks">
          <p className="xv-k">{d.checksLabel}</p>
          <ul role="list">
            {d.checks.map((c, i) => (
              <li key={c} style={vars({ "--i": i })}>
                <Tick />
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/* ── 08 · Budget : répartition, simulation, stratégie d'enchères ─────── */

function Budget({ d, locale }: { d: SeaVisuals["budget"]; locale: Locale }) {
  const id = useId();
  const m = d.model;
  const [budget, setBudget] = useState(m.start);
  const [pick, setPick] = useState(0);
  const clicksFor = (b: number) => m.cap * (1 - Math.exp(-b / m.k));
  const clicks = clicksFor(budget);
  // Des rendez-vous entiers : à CHF 600, on retrouve les 34 rendez-vous et le CPA de l'optimisation
  const bookings = Math.max(1, Math.round(clicks * m.rate));
  const cpa = budget / bookings;
  const strategy = d.strategies[pick] ?? d.strategies[0];
  // Courbe de rendement : clics estimés selon le budget (la demande locale plafonne)
  const W = 300;
  const H = 110;
  const x = (b: number) => ((b - m.min) / (m.max - m.min)) * W;
  const y = (b: number) => H - (clicksFor(b) / m.cap) * H;
  const steps = Array.from({ length: 27 }, (_, i) => m.min + ((m.max - m.min) * i) / 26);
  const curve = steps.map((b, i) => `${i ? "L" : "M"}${x(b).toFixed(1)},${y(b).toFixed(1)}`).join(" ");
  return (
    <div className="xv-budget">
      <div className="xv-budget__left">
        <div className="xv-budget__split">
          <p className="xv-heading">
            {d.totalLabel} · {chf(locale, d.total)}
          </p>
          <div className="xv-budget__bar" aria-hidden="true">
            {d.split.map((p, i) => (
              <span key={p.name} style={vars({ flexGrow: p.amount, "--i": i })} />
            ))}
          </div>
          <ul className="xv-budget__legend" role="list">
            {d.split.map((p, i) => (
              <li key={p.name} style={vars({ "--i": i })}>
                <i aria-hidden="true" />
                {p.name} <b>{chf(locale, p.amount)}</b>
              </li>
            ))}
          </ul>
        </div>
        <div className="xv-budget__strategies">
          <p className="xv-k" id={`${id}-s`}>
            {d.strategiesLabel}
          </p>
          <div className="xv-chips xv-chips--small" role="group" aria-labelledby={`${id}-s`}>
            {d.strategies.map((s, i) => (
              <button key={s.name} type="button" aria-pressed={i === pick} onClick={() => setPick(i)}>
                {s.name}
              </button>
            ))}
          </div>
          {strategy && (
            <dl className="xv-budget__strategy" aria-live="polite">
              <div>
                <dt>{d.whenLabel}</dt>
                <dd>{strategy.when}</dd>
              </div>
              <div>
                <dt>{d.needsLabel}</dt>
                <dd>{strategy.needs}</dd>
              </div>
              <div>
                <dt>{d.stageLabel}</dt>
                <dd>{strategy.stage}</dd>
              </div>
            </dl>
          )}
        </div>
      </div>
      <div className="xv-budget__sim">
        <p className="xv-heading">{d.simLabel}</p>
        <div className="xv-range">
          <label htmlFor={`${id}-b`}>{d.sliderLabel}</label>
          <output htmlFor={`${id}-b`}>{chf(locale, budget)}</output>
          <input
            id={`${id}-b`}
            type="range"
            min={m.min}
            max={m.max}
            step={m.step}
            value={budget}
            aria-valuetext={chf(locale, budget)}
            onChange={(e) => setBudget(Number(e.target.value))}
          />
        </div>
        <svg className="xv-budget__curve" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
          <path d={`${curve} L${W},${H} L0,${H} Z`} className="xv-budget__area" />
          <path d={curve} className="xv-budget__line" />
          <line x1={x(budget)} x2={x(budget)} y1={0} y2={H} className="xv-budget__now" />
        </svg>
        <dl className="xv-budget__out" aria-live="polite">
          <div>
            <dt>{d.clicksLabel}</dt>
            <dd>{formatNumber(locale, Math.round(clicks))}</dd>
          </div>
          <div>
            <dt>{d.bookingsLabel}</dt>
            <dd>{formatNumber(locale, bookings)}</dd>
          </div>
          <div className={cpa > m.maxCpa ? "is-over" : undefined}>
            <dt>{d.cpaLabel}</dt>
            <dd>
              {chf(locale, cpa, 2)}
              <span>{d.maxCpaLabel}</span>
            </dd>
          </div>
        </dl>
        <p className="xv-note">{d.note}</p>
      </div>
    </div>
  );
}

/* ── 09 · Tracking : le trajet d'une conversion ──────────────────────── */

function Tracking({ d }: { d: SeaVisuals["tracking"] }) {
  const id = useId();
  const [consent, setConsent] = useState(true);
  return (
    <div className="xv-track" data-consent={consent ? "yes" : "no"}>
      <div className="xv-track__consent">
        <p className="xv-k" id={`${id}-c`}>
          {d.consentLabel}
        </p>
        <div className="xv-switch" role="group" aria-labelledby={`${id}-c`}>
          <button type="button" aria-pressed={consent} onClick={() => setConsent(true)}>
            {d.accepted}
          </button>
          <button type="button" aria-pressed={!consent} onClick={() => setConsent(false)}>
            {d.refused}
          </button>
        </div>
      </div>
      <ol className="xv-track__flow" role="list" key={consent ? "yes" : "no"}>
        {d.nodes.map((n, i) => (
          <li key={n.label} style={vars({ "--i": i })} className={!consent && i >= 2 ? "is-limited" : undefined}>
            <span className="xv-track__num">{pad(i + 1)}</span>
            <b>{n.label}</b>
            <span>{n.detail}</span>
          </li>
        ))}
      </ol>
      <p className="xv-callout" aria-live="polite">
        {consent ? d.acceptedNote : d.refusedNote}
      </p>
      <div className="xv-track__checks">
        <p className="xv-k">{d.checksLabel}</p>
        <ul role="list">
          {d.checks.map((c, i) => (
            <li key={c} style={vars({ "--i": i })}>
              <Tick />
              {c}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ── 10 · Optimisation : le coût par rendez-vous baisse ──────────────── */

function Optimize({ d }: { d: SeaVisuals["optimize"] }) {
  const n = d.cpa.length;
  const top = Math.max(...d.cpa, d.max) * 1.12;
  return (
    <div className="xv-opt">
      <p className="xv-heading">{d.kpisLabel}</p>
      <dl className="xv-opt__kpis">
        {d.kpis.map((k, i) => (
          <div key={k.label} style={vars({ "--i": i })}>
            <dt>{k.label}</dt>
            <dd>{k.value}</dd>
          </div>
        ))}
      </dl>
      <div className="xv-opt__chart">
        <p className="xv-k">{d.chartLabel}</p>
        <p className="sr-only">{d.summary}</p>
        <div className="xv-opt__plot" aria-hidden="true">
          <div className="xv-opt__max" style={vars({ "--y": d.max / top })}>
            <span>{d.maxLabel}</span>
          </div>
          <div className="xv-opt__bars">
            {d.cpa.map((v, i) => (
              <span key={i} className={v > d.max ? "is-over" : undefined} style={vars({ "--h": v / top, "--i": i })} />
            ))}
          </div>
          {d.events.map((e, i) => (
            <span key={e.text} className="xv-opt__event" style={vars({ "--x": (e.week - 0.5) / n, "--i": i })}>
              {i + 1}
            </span>
          ))}
        </div>
        <div className="xv-opt__weeks" aria-hidden="true">
          {d.weeks.map((w) => (
            <span key={w}>{w}</span>
          ))}
        </div>
        <ol className="xv-opt__legend" role="list" aria-hidden="true">
          {d.events.map((e, i) => (
            <li key={e.text}>
              <b>{i + 1}</b>
              {e.text}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/* ── 11 · Rentabilité : du budget au chiffre d'affaires ──────────────── */

function Profit({ d, locale }: { d: SeaVisuals["profit"]; locale: Locale }) {
  const max = Math.max(...d.campaigns.map((c) => c.revenue));
  return (
    <div className="xv-profit">
      <p className="sr-only">{d.summary}</p>
      <ol className="xv-profit__flow" role="list">
        {d.flow.map((f, i) => {
          const money = f.value.startsWith("CHF");
          return (
            <li key={f.label} style={vars({ "--i": i })}>
              <b>
                {/* La devise passe au-dessus du montant ; la ligne reste là pour aligner les chiffres */}
                <small aria-hidden={!money || undefined}>{money ? "CHF" : NB}</small> {money ? f.value.slice(3).trim() : f.value}
              </b>
              <span>{f.label}</span>
            </li>
          );
        })}
      </ol>
      <div className="xv-profit__campaigns">
        <p className="xv-k">{d.campaignsLabel}</p>
        <ul className="xv-profit__rows" role="list">
          {d.campaigns.map((c, i) => (
            <li key={c.name} style={vars({ "--s": c.spend / max, "--r": c.revenue / max, "--i": i })}>
              <span className="xv-profit__name">{c.name}</span>
              <span className="xv-profit__bars" aria-hidden="true">
                <i className="is-spend" />
                <i className="is-revenue" />
              </span>
              <span className="xv-profit__nums">
                <span>
                  {d.spendLabel} {chf(locale, c.spend)}
                </span>
                <span>
                  {d.revenueLabel} {chf(locale, c.revenue)}
                </span>
                <b>
                  {d.roasLabel} {formatNumber(locale, c.revenue / c.spend, 1)}
                </b>
              </span>
            </li>
          ))}
        </ul>
        <p className="xv-callout xv-callout--accent">{d.move}</p>
      </div>
    </div>
  );
}
