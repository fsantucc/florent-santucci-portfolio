"use client";

import { useId, useMemo, useRef, useState } from "react";
import type { ExperienceOutro, SemVisual as SemVisualName, SemVisuals, SemZone } from "@/content/experiences/types";
import type { Locale } from "@/lib/i18n";
import { chf, quote, useConnectors, vars, type Drawn, type Link } from "./shared";

/**
 * Les dix visuels de l'expérience SEM, et sa finale. Univers « coordination » : réseaux,
 * flux entre les deux leviers, tableaux de bord communs. Code couleur constant :
 * SEO = encre, SEA = vermillon, ce qui relève des deux = les deux.
 * Même atelier fictif que les méthodes SEO et SEA ; pièces communes dans ./shared.tsx.
 */

export function SemVisual({ name, data, locale }: { name: SemVisualName; data: SemVisuals; locale: Locale }) {
  switch (name) {
    case "destination":
      return <Destination d={data.destination} />;
    case "journey":
      return <Journey d={data.journey} locale={locale} />;
    case "opportunities":
      return <Opportunities d={data.opportunities} />;
    case "visibility":
      return <Visibility d={data.visibility} />;
    case "synergy":
      return <Synergy d={data.synergy} />;
    case "resources":
      return <Resources d={data.resources} locale={locale} />;
    case "experience":
      return <Experience d={data.experience} />;
    case "data":
      return <Data d={data.data} locale={locale} />;
    case "optimize":
      return <Optimize d={data.optimize} locale={locale} />;
    case "growth":
      return <Growth d={data.growth} />;
  }
}

function Links({ w, h, paths, className }: { w: number; h: number; paths: Drawn[]; className?: (p: Drawn) => string }) {
  return (
    <svg className="xv-links" width={w} height={h} viewBox={`0 0 ${w || 1} ${h || 1}`} aria-hidden="true">
      {paths.map((p, i) => (
        <path
          key={p.key}
          d={p.d}
          pathLength={1}
          className={`xv-link xv-link--${p.kind}${className ? ` ${className(p)}` : ""}`}
          style={vars({ "--i": i })}
        />
      ))}
    </svg>
  );
}

function Tick() {
  return <span className="xv-tick" aria-hidden="true" />;
}

/* ── 01 · La destination : d'où l'on part, où l'on va, ce qui le mesure ─── */

function Destination({ d }: { d: SemVisuals["destination"] }) {
  const ref = useRef<HTMLDivElement>(null);
  const links = useMemo<Link[]>(
    () => d.branches.map((_, i) => ({ from: "target", to: `b${i}`, kind: "branch", axis: "y" })),
    [d.branches],
  );
  const { w, h, paths } = useConnectors(ref, links);
  return (
    <div className="xv-dest" ref={ref}>
      <Links w={w} h={h} paths={paths} />
      <div
        className="xv-dest__track"
        aria-hidden="true"
        style={vars({ "--a": d.today / d.capacity, "--b": d.target / d.capacity })}
      >
        <span className="xv-dest__fill is-today" />
        <span className="xv-dest__fill is-gap" />
        <span className="xv-dest__tick is-today">{d.today}</span>
        <span className="xv-dest__tick is-target">{d.target}</span>
        <span className="xv-dest__tick is-capacity">{d.capacity}</span>
      </div>
      <dl className="xv-dest__marks">
        <div className="is-today">
          <dt>{d.todayLabel}</dt>
          <dd>
            <b>{d.today}</b> {d.unit}
            <span>{d.todayNote}</span>
          </dd>
        </div>
        <div className="is-target" data-node="target">
          <dt>{d.targetLabel}</dt>
          <dd>
            <b>{d.target}</b> {d.unit}
            <span>{d.targetNote}</span>
          </dd>
        </div>
        <div className="is-capacity">
          <dt>{d.capacityLabel}</dt>
          <dd>
            <b>{d.capacity}</b> {d.unit}
          </dd>
        </div>
      </dl>
      <p className="xv-k xv-dest__branchlabel">{d.branchesLabel}</p>
      <ul className="xv-dest__branches" role="list">
        {d.branches.map((b, i) => (
          <li key={b.name} data-node={`b${i}`} style={vars({ "--i": i })}>
            <b>{b.name}</b>
            <span>{b.goal}</span>
            <span className="xv-dest__kpi">
              {b.kpi} <strong>{b.value}</strong>
            </span>
          </li>
        ))}
      </ul>
      <div className="xv-dest__bottom">
        <dl className="xv-dest__resources">
          <dt className="xv-k">{d.resourcesLabel}</dt>
          {d.resources.map((r) => (
            <dd key={r.label}>
              <span>{r.label}</span> <b>{r.value}</b>
            </dd>
          ))}
        </dl>
        <p className="xv-dest__north">
          <span className="xv-k">{d.northStarLabel}</span>
          {d.northStar}
        </p>
      </div>
    </div>
  );
}

/* ── 02 · Le parcours : quatre moments, une demande qui varie ─────────── */

function Journey({ d, locale }: { d: SemVisuals["journey"]; locale: Locale }) {
  const last = d.stages.length - 1;
  return (
    <div className="xv-journey">
      <p className="xv-journey__persona">{d.persona}</p>
      <ol className="xv-journey__stages" role="list">
        {d.stages.map((s, i) => (
          <li key={s.name} className={i === last ? "is-act" : undefined} style={vars({ "--i": i })}>
            <p className="xv-journey__head">
              <b>{s.name}</b>
              <span>{s.when}</span>
            </p>
            <p className="xv-journey__thought">
              <span className="sr-only">{d.labels.thought} : </span>
              {quote(locale, s.thought)}
            </p>
            <p className="xv-journey__query">
              <span className="sr-only">{d.labels.query} : </span>
              <code>{s.query}</code>
            </p>
            <p className="xv-journey__need">
              <span className="xv-journey__needlabel">{d.labels.need}</span> {s.need}
            </p>
          </li>
        ))}
      </ol>
      <div className="xv-journey__trend">
        <p className="xv-k">{d.trendLabel}</p>
        <p className="sr-only">{d.summary}</p>
        <div className="xv-journey__bars" aria-hidden="true">
          {d.demand.map((v, i) => (
            <span key={i} className={v >= 95 ? "is-peak" : undefined} style={vars({ "--h": v / 100, "--i": i })}>
              <i>{d.months[i]}</i>
            </span>
          ))}
        </div>
        <p className="xv-note">{d.trendNote}</p>
      </div>
    </div>
  );
}

/* ── 03 · Les opportunités : deux ensembles qui se croisent ──────────── */

const zonesInVenn: SemZone[] = ["seo", "both", "sea"];

function Opportunities({ d }: { d: SemVisuals["opportunities"] }) {
  const id = useId();
  const [sel, setSel] = useState(() => Math.max(0, d.keywords.findIndex((k) => k.zone === "both")));
  const k = d.keywords[sel] ?? d.keywords[0];
  const chip = (zone: SemZone) =>
    d.keywords.map((kw, i) =>
      kw.zone === zone ? (
        <li key={kw.query}>
          <button type="button" aria-pressed={i === sel} aria-controls={`${id}-d`} onClick={() => setSel(i)}>
            {kw.query}
          </button>
        </li>
      ) : null,
    );
  if (!k) return null;
  return (
    <div className="xv-opp">
      <p className="sr-only">{d.hint}</p>
      <div className="xv-venn">
        {zonesInVenn.map((zone) => (
          <p key={`l-${zone}`} className={`xv-venn__label is-${zone}`}>
            <b>{d.zones[zone]}</b>
            <span>{d.zoneNotes[zone]}</span>
          </p>
        ))}
        {zonesInVenn.map((zone) => (
          <ul key={zone} className={`xv-venn__zone is-${zone}`} role="list" aria-label={d.zones[zone]}>
            {chip(zone)}
          </ul>
        ))}
      </div>
      <div className="xv-venn__none">
        <p className="xv-venn__label is-none">
          <b>{d.zones.none}</b>
          <span>{d.zoneNotes.none}</span>
        </p>
        <ul className="xv-venn__zone is-none" role="list" aria-label={d.zones.none}>
          {chip("none")}
        </ul>
      </div>
      <div className="xv-opp__detail" id={`${id}-d`} aria-live="polite">
        <p className="xv-opp__query">
          <code>{k.query}</code>
          <span className={`xv-opp__zone is-${k.zone}`}>{d.zones[k.zone]}</span>
        </p>
        <dl>
          <div>
            <dt>{d.factsLabel}</dt>
            <dd>{k.facts}</dd>
          </div>
          <div>
            <dt>{d.whyLabel}</dt>
            <dd>{k.why}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

/* ── 04 · La visibilité : une page de résultats, recherche par recherche ─ */

function Visibility({ d }: { d: SemVisuals["visibility"] }) {
  const id = useId();
  const [q, setQ] = useState(1);
  const query = d.queries[q] ?? d.queries[0];
  if (!query) return null;
  return (
    <div className="xv-serp">
      <p className="xv-k" id={`${id}-q`}>
        {d.queriesLabel}
      </p>
      <div className="xv-chips xv-serp__queries" role="group" aria-labelledby={`${id}-q`}>
        {d.queries.map((x, i) => (
          <button key={x.query} type="button" aria-pressed={i === q} onClick={() => setQ(i)}>
            {x.query}
            <span>{x.stage}</span>
          </button>
        ))}
      </div>
      <div className="xv-serp__body">
        <div className="xv-serp__page" key={q}>
          <p className="xv-serp__bar">
            <span className="xv-serp__lens" aria-hidden="true" />
            {query.query}
          </p>
          <ol className="xv-serp__results" role="list">
            {query.results.map((r, i) => (
              <li
                key={`${r.site}-${r.title}`}
                className={`xv-serp__result is-${r.kind}${r.ours ? " is-ours" : ""}`}
                style={vars({ "--i": i })}
              >
                <p className="xv-serp__meta">
                  {r.kind === "ad" && (
                    <>
                      <b>{d.sponsored}</b> ·{" "}
                    </>
                  )}
                  {r.site}
                </p>
                <p className="xv-serp__title">{r.title}</p>
                {r.ours && (
                  <span className="xv-serp__flag">
                    {d.oursLabel} · {r.kind === "ad" ? "SEA" : "SEO"}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>
        <div className="xv-serp__plan" aria-live="polite">
          <dl>
            <div>
              <dt>{d.stageLabel}</dt>
              <dd>{query.stage}</dd>
            </div>
            <div>
              <dt>{d.planLabel}</dt>
              <dd>{query.plan}</dd>
            </div>
          </dl>
          <p className="xv-callout xv-callout--accent">{query.why}</p>
        </div>
      </div>
    </div>
  );
}

/* ── 05 · Les synergies : ce qui circule d'un levier à l'autre ──────── */

function Synergy({ d }: { d: SemVisuals["synergy"] }) {
  const [sel, setSel] = useState(0);
  const flow = d.flows[sel] ?? d.flows[0];
  const route = (from: "seo" | "sea") => (from === "sea" ? `${d.levers.sea.name} → ${d.levers.seo.name}` : `${d.levers.seo.name} → ${d.levers.sea.name}`);
  if (!flow) return null;
  return (
    <div className="xv-syn">
      <div className="xv-syn__map">
        <p className="xv-syn__node is-seo">
          <b>{d.levers.seo.name}</b>
          <span>{d.levers.seo.role}</span>
        </p>
        <ul className="xv-syn__flows" role="list" aria-label={d.flowsLabel}>
          {d.flows.map((f, i) => (
            <li key={f.label} style={vars({ "--i": i })}>
              <button type="button" className={`xv-syn__flow is-from-${f.from}`} aria-pressed={i === sel} onClick={() => setSel(i)}>
                <span className="xv-syn__line" aria-hidden="true" />
                <span className="xv-syn__label">{f.label}</span>
                <span className="sr-only"> ({route(f.from)})</span>
              </button>
            </li>
          ))}
        </ul>
        <p className="xv-syn__node is-sea">
          <b>{d.levers.sea.name}</b>
          <span>{d.levers.sea.role}</span>
        </p>
      </div>
      <div className={`xv-syn__detail is-from-${flow.from}`} aria-live="polite">
        <p className="xv-k">{route(flow.from)}</p>
        <p>{flow.example}</p>
      </div>
      <p className="xv-syn__rule">{d.rule}</p>
    </div>
  );
}

/* ── 06 · Les ressources : un budget, quatre trimestres, trois scénarios ─ */

function Resources({ d, locale }: { d: SemVisuals["resources"]; locale: Locale }) {
  const id = useId();
  const [s, setS] = useState(d.defaultScenario);
  const [q, setQ] = useState(0);
  const scenario = d.scenarios[s] ?? d.scenarios[0];
  const quarter = d.quarters[q] ?? d.quarters[0];
  const parts = scenario?.quarters[q] ?? [];
  const max = Math.max(...d.scenarios.map((x) => x.total));
  if (!scenario || !quarter) return null;
  return (
    <div className="xv-res">
      <div className="xv-res__controls">
        <p className="xv-k" id={`${id}-s`}>
          {d.scenariosLabel}
        </p>
        <div className="xv-switch" role="group" aria-labelledby={`${id}-s`}>
          {d.scenarios.map((x, i) => (
            <button key={x.name} type="button" aria-pressed={i === s} onClick={() => setS(i)}>
              {x.name}
            </button>
          ))}
        </div>
        <p className="xv-res__total">
          <b>{chf(locale, scenario.total)}</b> {d.perMonth}
        </p>
      </div>
      <div className="xv-res__chart">
        <ol className="xv-res__quarters" role="list" aria-label={d.quartersLabel}>
          {scenario.quarters.map((amounts, i) => (
            <li key={d.quarters[i]?.name ?? i} style={vars({ "--h": scenario.total / max, "--i": i })}>
              <button type="button" className="xv-res__col" aria-pressed={i === q} onClick={() => setQ(i)}>
                <span className="xv-res__stack" aria-hidden="true" key={s}>
                  {amounts.map((v, c) => (
                    <i key={c} style={vars({ flexGrow: v })} />
                  ))}
                </span>
                <span className="xv-res__qname">{d.quarters[i]?.name}</span>
                <span className="sr-only"> · {d.quarters[i]?.phase}</span>
              </button>
            </li>
          ))}
        </ol>
        <ul className="xv-res__legend" role="list" aria-hidden="true">
          {d.categories.map((c) => (
            <li key={c}>
              <i />
              {c}
            </li>
          ))}
        </ul>
      </div>
      <div className="xv-res__detail" aria-live="polite">
        <p className="xv-res__phase">
          <b>{quarter.name}</b> · {quarter.phase}
        </p>
        <p className="xv-res__why">{quarter.why}</p>
        <dl className="xv-res__split">
          {d.categories.map((c, i) => (
            <div key={c}>
              <dt>{c}</dt>
              <dd>{chf(locale, parts[i] ?? 0)}</dd>
            </div>
          ))}
        </dl>
        <p className="xv-note">{scenario.note}</p>
      </div>
      <p className="sr-only">{d.summary}</p>
    </div>
  );
}

/* ── 07 · L'expérience : deux entrées, une page, une promesse ─────────── */

const experienceLinks: Link[] = [
  { from: "e0", to: "page", kind: "in" },
  { from: "e1", to: "page", kind: "in" },
  { from: "page", to: "out", kind: "out" },
];

function Experience({ d }: { d: SemVisuals["experience"] }) {
  const id = useId();
  const [kept, setKept] = useState(true);
  const ref = useRef<HTMLDivElement>(null);
  const { w, h, paths } = useConnectors(ref, experienceLinks);
  return (
    <div className={`xv-exp${kept ? "" : " is-broken"}`}>
      <div className="xv-exp__mode">
        <p className="xv-k" id={`${id}-m`}>
          {d.modeLabel}
        </p>
        <div className="xv-switch" role="group" aria-labelledby={`${id}-m`}>
          <button type="button" aria-pressed={kept} onClick={() => setKept(true)}>
            {d.kept}
          </button>
          <button type="button" aria-pressed={!kept} onClick={() => setKept(false)}>
            {d.broken}
          </button>
        </div>
      </div>
      <div className="xv-exp__flow" ref={ref}>
        <Links w={w} h={h} paths={paths} />
        <div className="xv-exp__entries">
          {d.entries.map((e, i) => (
            <div key={e.label} className={`xv-exp__entry is-${e.kind}`} data-node={`e${i}`}>
              <p className="xv-exp__label">{e.label}</p>
              <p className="xv-exp__title">{e.title}</p>
              <p className="xv-exp__text">{e.text}</p>
            </div>
          ))}
        </div>
        <div className="xv-exp__page" data-node="page">
          <p className="xv-exp__label">{d.pageLabel}</p>
          <p className="xv-exp__pagetitle">{d.pageTitle}</p>
          <ul className="xv-exp__promises" role="list" aria-live="polite">
            {d.promiseLabels.map((label, i) => {
              const value = kept ? d.pageKept[i] : d.pageBroken[i];
              const ok = kept || d.pageBroken[i] === d.pageKept[i];
              return (
                <li key={label} className={ok ? "is-ok" : "is-ko"}>
                  <span className="xv-exp__plabel">{label}</span>
                  <span className="xv-exp__pvalue">{value ?? "—"}</span>
                  <span className="sr-only"> ({ok ? d.kept : d.broken})</span>
                </li>
              );
            })}
          </ul>
          <span className="xv-exp__cta">{kept ? d.cta : d.brokenCta}</span>
        </div>
        <div className="xv-exp__out" data-node="out">
          <p className="xv-exp__label">{d.outcomeLabel}</p>
          <p className="xv-exp__result">
            {kept ? <Tick /> : <span className="xv-exp__back" aria-hidden="true" />}
            {kept ? d.outcomeKept : d.outcomeBroken}
          </p>
        </div>
      </div>
      <p className="xv-callout xv-exp__note">{kept ? d.noteKept : d.noteBroken}</p>
    </div>
  );
}

/* ── 08 · Les données : cinq sources, une lecture ────────────────────── */

function Data({ d, locale }: { d: SemVisuals["data"]; locale: Locale }) {
  const id = useId();
  const [real, setReal] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const links = useMemo<Link[]>(() => d.sources.map((_, i) => ({ from: `s${i}`, to: "hub", kind: "data" })), [d.sources]);
  const { w, h, paths } = useConnectors(ref, links);
  const c = d.conversions;
  const naive = c.parts.reduce((sum, p) => sum + p.value, 0);
  const shown = real ? c.real : naive;
  return (
    <div className="xv-data" ref={ref}>
      <Links w={w} h={h} paths={paths} />
      <div className="xv-data__sources">
        <p className="xv-k">{d.sourcesLabel}</p>
        <ul role="list">
          {d.sources.map((s, i) => (
            <li key={s.name} data-node={`s${i}`} style={vars({ "--i": i })}>
              <b>{s.name}</b>
              <span>{s.measures}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="xv-data__hub" data-node="hub">
        <p className="xv-k">{d.dashboardLabel}</p>
        <dl className="xv-data__tiles">
          {d.tiles.map((t, i) => (
            <div key={t.label} style={vars({ "--i": i })}>
              <dt>{t.label}</dt>
              <dd className="xv-data__value">{t.value}</dd>
              <dd className="xv-data__src">{t.source}</dd>
            </div>
          ))}
        </dl>
        <div className={`xv-data__conv${real ? " is-real" : ""}`}>
          <div className="xv-data__convhead">
            <p className="xv-k" id={`${id}-c`}>
              {c.label}
            </p>
            <div className="xv-switch" role="group" aria-labelledby={`${id}-c`}>
              <button type="button" aria-pressed={!real} onClick={() => setReal(false)}>
                {c.naive}
              </button>
              <button type="button" aria-pressed={real} onClick={() => setReal(true)}>
                {c.reconciled}
              </button>
            </div>
          </div>
          <div className="xv-data__result" aria-live="polite">
            <p className="xv-data__big">
              <b>{shown}</b>
              <span>{real ? c.realLabel : c.parts.map((p) => `${p.value} ${p.label}`).join(" + ")}</span>
            </p>
            <p className="xv-data__cpa">
              {c.cpaLabel} <b>{chf(locale, c.budget / shown, 2)}</b>
            </p>
            <p className="xv-note">{real ? c.realNote : c.naiveNote}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── 09 · L'optimisation : deux lectures, un système, des décisions ──── */

const optimizeLinks: Link[] = [
  { from: "seo", to: "system", kind: "seo" },
  { from: "sea", to: "system", kind: "sea" },
  { from: "system", to: "actions", kind: "sem" },
];

function Optimize({ d, locale }: { d: SemVisuals["optimize"]; locale: Locale }) {
  const [sel, setSel] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const { w, h, paths } = useConnectors(ref, optimizeLinks);
  const refs = new Set(d.actions[sel]?.refs ?? []);
  const seoMax = Math.max(...d.seo.map((r) => r.value), 1);
  const seaMax = Math.max(...d.sea.map((r) => r.value), d.max) * 1.08;
  return (
    <div className="xv-optim" ref={ref}>
      <Links w={w} h={h} paths={paths} />
      <p className="sr-only">{d.summary}</p>
      <div className="xv-optim__charts">
        <div className="xv-optim__chart is-seo" data-node="seo">
          <p className="xv-k">{d.seoLabel}</p>
          <ul role="list">
            {d.seo.map((r, i) => (
              <li key={r.id} className={refs.has(r.id) ? "is-ref" : undefined} style={vars({ "--v": r.value / seoMax, "--i": i })}>
                <span className="xv-optim__name">{r.name}</span>
                <span className="xv-optim__bar" aria-hidden="true">
                  <i />
                </span>
                <b>{r.value}</b>
                <span className="xv-optim__note">{r.note}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="xv-optim__chart is-sea" data-node="sea" style={vars({ "--x": d.max / seaMax })}>
          <p className="xv-k">{d.seaLabel}</p>
          <ul role="list">
            {d.sea.map((r, i) => (
              <li
                key={r.id}
                className={`${refs.has(r.id) ? "is-ref" : ""}${r.value > d.max ? " is-over" : ""}`.trim() || undefined}
                style={vars({ "--v": r.value / seaMax, "--i": i })}
              >
                <span className="xv-optim__name">{r.name}</span>
                <span className="xv-optim__bar" aria-hidden="true">
                  <i />
                </span>
                <b>{chf(locale, r.value)}</b>
                <span className="xv-optim__note">{r.note}</span>
              </li>
            ))}
          </ul>
          <p className="xv-optim__max" aria-hidden="true">
            <span>{d.maxLabel}</span>
          </p>
        </div>
      </div>
      <p className="xv-optim__system" data-node="system">
        <span>{d.systemLabel}</span>
      </p>
      <div className="xv-optim__actions" data-node="actions">
        <p className="xv-k">{d.actionsLabel}</p>
        <ol role="list">
          {d.actions.map((a, i) => (
            <li key={a.text} style={vars({ "--i": i })}>
              <button type="button" className={`is-${a.kind}`} aria-pressed={i === sel} onClick={() => setSel(i)}>
                <span className="xv-optim__tag">{a.tag}</span>
                <span className="xv-optim__text">{a.text}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/* ── 10 · La croissance : un système qui s'étend, étape après étape ──── */

function Growth({ d }: { d: SemVisuals["growth"] }) {
  const id = useId();
  const [s, setS] = useState(Math.min(2, d.stages.length - 1));
  const ref = useRef<HTMLDivElement>(null);
  const links = useMemo<Link[]>(
    () => d.nodes.map((n) => ({ from: n.id, to: "center", kind: n.side, axis: n.side === "both" ? "y" : "x" })),
    [d.nodes],
  );
  const { w, h, paths } = useConnectors(ref, links);
  const stage = d.stages[s] ?? d.stages[0];
  const active = new Set(stage?.nodes ?? []);
  const side = (which: "seo" | "sea" | "both") => (
    <ul className={`xv-growth__side is-${which}`} role="list" aria-label={d.sideLabels[which]}>
      {d.nodes
        .filter((n) => n.side === which)
        .map((n) => (
          <li key={n.id} data-node={n.id} className={active.has(n.id) ? "is-on" : "is-off"}>
            {n.name}
            {!active.has(n.id) && <span className="xv-growth__soon"> · {d.upcoming}</span>}
          </li>
        ))}
    </ul>
  );
  if (!stage) return null;
  return (
    <div className="xv-growth">
      <div className="xv-growth__stages" role="group" aria-labelledby={`${id}-s`}>
        <span className="sr-only" id={`${id}-s`}>
          {d.stagesLabel}
        </span>
        {d.stages.map((x, i) => (
          <button key={x.name} type="button" aria-pressed={i === s} onClick={() => setS(i)}>
            {x.name}
          </button>
        ))}
      </div>
      <div className="xv-growth__net" ref={ref}>
        <Links
          w={w}
          h={h}
          paths={paths}
          className={(p) => (active.has(p.key.slice(0, -"-center".length)) ? "is-on" : "is-off")}
        />
        <p className="xv-growth__sidelabel is-seo" aria-hidden="true">
          {d.sideLabels.seo}
        </p>
        <p className="xv-growth__sidelabel is-sea" aria-hidden="true">
          {d.sideLabels.sea}
        </p>
        {side("seo")}
        <p className="xv-growth__center" data-node="center">
          {d.center}
        </p>
        {side("sea")}
        {side("both")}
      </div>
      <dl className="xv-growth__kpis" aria-live="polite">
        {d.kpiLabels.map((label, i) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{stage.kpis[i]}</dd>
          </div>
        ))}
      </dl>
      <p className="xv-callout xv-growth__note">
        <b>{stage.name}</b> · {stage.note}
      </p>
    </div>
  );
}

/* ── Finale : SEO + SEA = SEM, vers l'acquisition et la croissance ──── */

const finaleLinks: Link[] = [
  { from: "seo", to: "sem", kind: "seo" },
  { from: "sea", to: "sem", kind: "sea" },
  { from: "sem", to: "goal", kind: "sem" },
];

export function SemFinale({ finale }: { finale: NonNullable<ExperienceOutro["finale"]> }) {
  const ref = useRef<HTMLDivElement>(null);
  const { w, h, paths } = useConnectors(ref, finaleLinks);
  return (
    <div className="xv-finale" ref={ref}>
      <Links w={w} h={h} paths={paths} />
      <p className="xv-heading xv-finale__label">{finale.label}</p>
      <div className="xv-finale__levers">
        {finale.levers.map((l, i) => (
          <p key={l.id} className={`xv-finale__lever is-${l.id}`} data-node={l.id} style={vars({ "--i": i })}>
            <span className={`xv-finale__motif is-${l.id}`} aria-hidden="true">
              {l.id === "seo"
                ? Array.from({ length: 5 }, (_, k) => <i key={k} style={vars({ "--k": k })} />)
                : Array.from({ length: 3 }, (_, k) => <i key={k} style={vars({ "--k": k })} />)}
            </span>
            <b>{l.name}</b>
            <span>{l.verb}</span>
          </p>
        ))}
      </div>
      <p className="xv-finale__center" data-node="sem">
        <b>{finale.center.name}</b>
        <span>{finale.center.verb}</span>
      </p>
      <div className="xv-finale__goal" data-node="goal">
        {/* Une courbe de croissance qui monte, point par point */}
        <svg className="xv-finale__curve" viewBox="0 0 120 40" aria-hidden="true">
          <path d="M3,36 L22,29 L40,31 L58,21 L77,17 L96,9 L115,4" pathLength={1} />
          <circle cx="115" cy="4" r="3.5" />
        </svg>
        <b>{finale.goal}</b>
        <span>{finale.goalLine}</span>
      </div>
    </div>
  );
}
