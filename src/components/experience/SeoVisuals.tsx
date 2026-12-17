"use client";

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import type { ArchNode, SeoVisual as SeoVisualName, SeoVisuals } from "@/content/experiences/types";
import type { Locale } from "@/lib/i18n";
import { NB, Score, intlTag, pad, quote, reduceMotion, useConnectors, vars, type Link } from "./shared";

/**
 * Les dix visuels de l'expérience SEO. HTML et SVG uniquement, aucune image ni
 * bibliothèque. Toutes les données viennent du contenu (fictif, signalé comme tel dans la
 * légende de chaque carte). Pièces communes : ./shared.tsx.
 */

export function SeoVisual({ name, data, locale }: { name: SeoVisualName; data: SeoVisuals; locale: Locale }) {
  switch (name) {
    case "market":
      return <Market d={data.market} locale={locale} />;
    case "competition":
      return <Competition d={data.competition} />;
    case "keywords":
      return <Keywords d={data.keywords} locale={locale} />;
    case "intent":
      return <Intent d={data.intent} />;
    case "architecture":
      return <Architecture d={data.architecture} locale={locale} />;
    case "clusters":
      return <Clusters d={data.clusters} />;
    case "brief":
      return <Brief d={data.brief} />;
    case "technical":
      return <Technical d={data.technical} locale={locale} />;
    case "authority":
      return <Authority d={data.authority} />;
    case "dashboard":
      return <Dashboard d={data.dashboard} />;
  }
}

/* ── 01 · Marché ──────────────────────────────────────────────────────── */

function Market({ d, locale }: { d: SeoVisuals["market"]; locale: Locale }) {
  const [active, setActive] = useState<number | null>(null);
  const pct = new Intl.NumberFormat(intlTag(locale), { style: "percent" });
  return (
    <div className="xv-market">
      <p className="xv-heading">{d.heading}</p>
      <div className="xv-market__bar" aria-hidden="true">
        {d.segments.map((s, i) => (
          <span
            key={s.name}
            className={`xv-market__seg${active === i ? " is-on" : ""}`}
            style={vars({ flexGrow: s.share, "--i": i })}
          >
            {pct.format(s.share / 100)}
          </span>
        ))}
      </div>
      <ul className="xv-market__list" role="list">
        {d.segments.map((s, i) => (
          <li
            key={s.name}
            className={active === i ? "is-on" : undefined}
            style={vars({ "--i": i })}
            onPointerEnter={() => setActive(i)}
            onPointerLeave={() => setActive(null)}
          >
            <span className="xv-market__name">
              <span className="xv-market__swatch" aria-hidden="true" />
              {s.name}
              <span className="xv-market__share">
                {pct.format(s.share / 100)}
                <span className="sr-only"> {d.shareLabel}</span>
              </span>
            </span>
            <span className="xv-market__row">
              <span className="xv-k">{d.needLabel}</span>
              {s.need}
            </span>
            <span className="xv-market__row">
              <span className="xv-k">{d.triggerLabel}</span>
              {s.trigger}
            </span>
          </li>
        ))}
      </ul>
      <p className="xv-callout">
        <span className="xv-callout__label">{d.opportunityLabel}</span>
        {d.opportunity}
      </p>
    </div>
  );
}

/* ── 02 · Concurrence ─────────────────────────────────────────────────── */

function Competition({ d }: { d: SeoVisuals["competition"] }) {
  return (
    <div className="xv-comp">
      <div className="xv-scroll">
        <table className="xv-table xv-comp__table">
          <thead>
            <tr>
              <th scope="col">{d.criterionLabel}</th>
              {d.competitors.map((c) => {
                // « Concurrent A » : sur petit écran, seule la lettre reste visible
                const cut = c.name.lastIndexOf(" ") + 1;
                return (
                  <th key={c.name} scope="col">
                    <span className="xv-comp__name">
                      <span className="xv-comp__long">{c.name.slice(0, cut)}</span>
                      {c.name.slice(cut)}
                    </span>
                    <span className="xv-comp__kind">{c.kind}</span>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {d.rows.map((row, i) => (
              <tr key={row.label} className={row.gap ? "is-gap" : undefined} style={vars({ "--i": i })}>
                <th scope="row">{row.label}</th>
                {row.scores.map((score, j) => (
                  <td key={j}>
                    <Score value={score} label={`${score} ${d.outOf}`} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="xv-callout xv-callout--accent">
        <span className="xv-callout__label">{d.gapLabel}</span>
        {d.gap}
      </p>
    </div>
  );
}

/* ── 03 · Mots-clés : le tableau se trie de lui-même ─────────────────── */

type SortKey = "volume" | "potential";

function Keywords({ d, locale }: { d: SeoVisuals["keywords"]; locale: Locale }) {
  const [by, setBy] = useState<SortKey>("volume");
  const rows = useRef(new Map<string, HTMLTableRowElement>());
  const before = useRef(new Map<string, number>());
  const touched = useRef(false);
  const nf = new Intl.NumberFormat(intlTag(locale));
  const max = Math.max(...d.rows.map((r) => r.volume));
  const sorted = [...d.rows].sort((a, b) =>
    by === "volume" ? b.volume - a.volume : b.potential - a.potential || b.volume - a.volume,
  );

  // FLIP : position de chaque ligne avant le tri…
  const sortBy = useCallback((next: SortKey) => {
    rows.current.forEach((el, key) => before.current.set(key, el.getBoundingClientRect().top));
    setBy(next);
  }, []);

  // … puis chaque ligne glisse de l'ancienne place vers la nouvelle
  useLayoutEffect(() => {
    if (!before.current.size) return;
    if (!reduceMotion()) {
      rows.current.forEach((el, key) => {
        const top = before.current.get(key);
        if (top === undefined) return;
        const dy = top - el.getBoundingClientRect().top;
        if (dy) {
          el.animate([{ transform: `translateY(${dy}px)` }, { transform: "none" }], {
            duration: 620,
            easing: "cubic-bezier(0.16, 0.84, 0.24, 1)",
          });
        }
      });
    }
    before.current.clear();
  }, [by]);

  // Démonstration, une seule fois : après un temps de lecture, le tableau se trie par potentiel
  useEffect(() => {
    if (reduceMotion()) return;
    const id = window.setTimeout(() => {
      if (!touched.current) sortBy("potential");
    }, 1900);
    return () => window.clearTimeout(id);
  }, [sortBy]);

  const choose = (key: SortKey) => {
    touched.current = true;
    if (key !== by) sortBy(key);
  };

  return (
    <div className="xv-kw" data-by={by}>
      <div className="xv-kw__tools">
        <span className="xv-k" id="xv-kw-sort">
          {d.sortLabel}
        </span>
        <div className="xv-switch" role="group" aria-labelledby="xv-kw-sort">
          <button type="button" aria-pressed={by === "volume"} onClick={() => choose("volume")}>
            {d.byVolume}
          </button>
          <button type="button" aria-pressed={by === "potential"} onClick={() => choose("potential")}>
            {d.byPotential}
          </button>
        </div>
      </div>
      <div className="xv-scroll">
        <table className="xv-table xv-kw__table">
          <thead>
            <tr>
              <th scope="col">{d.query}</th>
              <th scope="col" className="xv-kw__num">
                {d.volume}
              </th>
              <th scope="col" className="xv-kw__intent-col">
                {d.intent}
              </th>
              <th scope="col">{d.potential}</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((row, i) => (
              <tr
                key={row.query}
                ref={(el) => {
                  if (el) rows.current.set(row.query, el);
                  else rows.current.delete(row.query);
                }}
                className={`${row.kind === "off" ? "is-off" : ""}${i === 0 ? " is-top" : ""}`}
              >
                <th scope="row">
                  <span className="xv-kw__q">{row.query}</span>
                  {row.gloss && <span className="xv-kw__gloss">{row.gloss}</span>}
                  {/* Petit écran : l'intention passe sous la requête (la colonne est masquée) */}
                  <span className={`xv-tag xv-tag--${row.kind} xv-kw__intent-inline`}>{row.intent}</span>
                </th>
                <td className="xv-kw__num">
                  <span className="xv-kw__vol" style={vars({ "--v": row.volume / max })}>
                    {nf.format(row.volume)}
                  </span>
                </td>
                <td className="xv-kw__intent-col">
                  <span className={`xv-tag xv-tag--${row.kind}`}>{row.intent}</span>
                </td>
                <td>
                  <Score value={row.potential} label={`${row.potential} ${d.outOf}`} />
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

/* ── 04 · Intentions ──────────────────────────────────────────────────── */

function Intent({ d }: { d: SeoVisuals["intent"] }) {
  return (
    <div className="xv-intent">
      <div className="xv-intent__axis" aria-hidden="true">
        <span>{d.axisFrom}</span>
        <i />
        <span>{d.axisTo}</span>
      </div>
      <ol className="xv-intent__stages" role="list">
        {d.stages.map((s, i) => (
          <li key={s.stage} style={vars({ "--i": i })}>
            <span className="xv-intent__stage">
              {pad(i + 1)} · {s.stage}
            </span>
            <span className="xv-intent__query">
              <span className="xv-intent__lens" aria-hidden="true" />
              <span>
                {s.query}
                {s.gloss && <span className="xv-intent__gloss">{s.gloss}</span>}
              </span>
            </span>
            <span className="xv-intent__to" aria-hidden="true" />
            <span className="xv-intent__page">
              <span className="xv-k">{d.pageLabel}</span>
              {s.page}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ── 05 · Architecture : un arbre où chaque page dit son rôle ─────────── */

function flatten(node: ArchNode): ArchNode[] {
  return [node, ...(node.children ?? []).flatMap(flatten)];
}

function Architecture({ d, locale }: { d: SeoVisuals["architecture"]; locale: Locale }) {
  const all = useMemo(() => flatten(d.tree), [d.tree]);
  const [selected, setSelected] = useState(() => all.find((n) => n.type === "commercial")?.url ?? "/");
  const current = all.find((n) => n.url === selected) ?? d.tree;
  const node = (n: ArchNode) => (
    <button
      type="button"
      className={`xv-node xv-node--${n.type}`}
      aria-pressed={n.url === selected}
      onClick={() => setSelected(n.url)}
    >
      {n.label}
    </button>
  );
  return (
    <div className="xv-arch">
      <p className="xv-heading">{d.hint}</p>
      <div className="xv-arch__tree">
        <div className="xv-arch__root">{node(d.tree)}</div>
        <ul className="xv-arch__level" role="list">
          {(d.tree.children ?? []).map((c) => (
            <li key={c.url} className="xv-arch__col">
              {node(c)}
              {c.children && (
                <ul className="xv-arch__leaves" role="list">
                  {c.children.map((leaf) => (
                    <li key={leaf.url}>{node(leaf)}</li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </div>
      <dl className="xv-arch__detail" aria-live="polite">
        <div>
          <dt>{d.urlLabel}</dt>
          <dd className="xv-arch__url">
            {d.domain}
            <b>{current.url}</b>
          </dd>
        </div>
        <div>
          <dt>{d.roleLabel}</dt>
          <dd>{d.types[current.type]}</dd>
        </div>
        <div>
          <dt>{d.targetLabel}</dt>
          <dd>{current.target ? quote(locale, current.target) : "—"}</dd>
        </div>
      </dl>
    </div>
  );
}

/* ── 06 · Clusters : les articles nourrissent la page pilier ─────────── */

function Clusters({ d }: { d: SeoVisuals["clusters"] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState<string | null>(null);
  const links = useMemo<Link[]>(
    () => [
      ...d.articles.map((_, i) => ({ from: `a${i}`, to: "pillar", kind: "in" })),
      { from: "pillar", to: "money", kind: "money" },
    ],
    [d.articles],
  );
  const { w, h, paths } = useConnectors(ref, links);
  return (
    <div className="xv-cluster" ref={ref}>
      <svg className="xv-links" width={w} height={h} viewBox={`0 0 ${w || 1} ${h || 1}`} aria-hidden="true">
        {paths.map((p, i) => (
          <path
            key={p.key}
            d={p.d}
            pathLength={1}
            className={`xv-link xv-link--${p.kind}${hover && p.key.startsWith(`${hover}-`) ? " is-on" : ""}`}
            style={vars({ "--i": i })}
          />
        ))}
      </svg>
      <p className="sr-only">{d.summary}</p>
      <ul className="xv-cluster__articles" role="list">
        {d.articles.map((a, i) => (
          <li
            key={a}
            data-node={`a${i}`}
            className="xv-chip"
            style={vars({ "--i": i })}
            onPointerEnter={() => setHover(`a${i}`)}
            onPointerLeave={() => setHover(null)}
          >
            {a}
          </li>
        ))}
      </ul>
      <div className="xv-cluster__pillar" data-node="pillar">
        <span className="xv-k">{d.legend.pillar}</span>
        {d.pillar}
      </div>
      <div className="xv-cluster__money" data-node="money">
        <span className="xv-k">{d.legend.commercial}</span>
        {d.commercial}
      </div>
      <p className="xv-cluster__legend" aria-hidden="true">
        <span className="xv-legend xv-legend--article">{d.legend.article}</span>
        <span className="xv-legend xv-legend--pillar">{d.legend.pillar}</span>
        <span className="xv-legend xv-legend--money">{d.legend.commercial}</span>
      </p>
    </div>
  );
}

/* ── 07 · Contenus : le brief d'une page ─────────────────────────────── */

function Brief({ d }: { d: SeoVisuals["brief"] }) {
  return (
    <div className="xv-brief">
      <div className="xv-brief__sheet">
        <div className="xv-brief__head">
          <span className="xv-brief__title">{d.title}</span>
          <span className="xv-brief__ref">{d.ref}</span>
          <span className="xv-brief__stamp">{d.status}</span>
        </div>
        <dl className="xv-brief__fields">
          {d.fields.map((f, i) => (
            <div key={f.label} style={vars({ "--i": i })}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
        <div className="xv-brief__cols">
          <div>
            <p className="xv-k">{d.outlineLabel}</p>
            <ol className="xv-brief__outline" role="list">
              {d.outline.map((o) => (
                <li key={o.text} data-tag={o.tag}>
                  <span className="xv-brief__tag">{o.tag}</span>
                  {o.text}
                </li>
              ))}
            </ol>
          </div>
          <div>
            <p className="xv-k">{d.proofLabel}</p>
            <ul className="xv-brief__proof" role="list">
              {d.proof.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <p className="xv-k">{d.ctaLabel}</p>
            <span className="xv-brief__cta">
              {d.cta} <span aria-hidden="true">→</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── 08 · Technique : Core Web Vitals sur les seuils réels ───────────── */

const decimals = (n: number) => (Number.isInteger(n) ? 0 : (String(n).split(".")[1]?.length ?? 0));

function Technical({ d, locale }: { d: SeoVisuals["technical"]; locale: Locale }) {
  const fmt = (v: number, digits: number) =>
    new Intl.NumberFormat(intlTag(locale), { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(v);
  return (
    <div className="xv-tech">
      <ul className="xv-tech__vitals" role="list">
        {d.vitals.map((v, i) => {
          const unit = v.unit ? `${NB}${v.unit}` : "";
          return (
            <li key={v.id} style={vars({ "--i": i })}>
              <div className="xv-vital__head">
                <span className="xv-vital__id">{v.id}</span>
                <span className="xv-vital__label">{v.label}</span>
                <span className="xv-vital__value">
                  {fmt(v.value, v.digits)}
                  {unit}
                </span>
              </div>
              <div
                className="xv-vital__scale"
                aria-hidden="true"
                style={vars({ "--g": v.good / v.max, "--p": v.poor / v.max, "--x": Math.min(v.value / v.max, 1) })}
              >
                <span className="xv-vital__zone xv-vital__zone--good" />
                <span className="xv-vital__zone xv-vital__zone--mid" />
                <span className="xv-vital__zone xv-vital__zone--poor" />
                <span className="xv-vital__marker" />
              </div>
              <p className="xv-vital__legend">
                <span>
                  {d.zones.good} ≤ {fmt(v.good, decimals(v.good))}
                  {unit}
                </span>
                <span>
                  {d.zones.poor} &gt; {fmt(v.poor, decimals(v.poor))}
                  {unit}
                </span>
              </p>
            </li>
          );
        })}
      </ul>
      <div className="xv-tech__checks">
        <p className="xv-k">{d.checksLabel}</p>
        <ul role="list">
          {d.checks.map((c, i) => (
            <li key={c} style={vars({ "--i": i })}>
              <span className="xv-tick" aria-hidden="true" />
              {c}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ── 09 · Autorité : d'où viennent les liens ─────────────────────────── */

function Authority({ d }: { d: SeoVisuals["authority"] }) {
  const ref = useRef<HTMLDivElement>(null);
  const links = useMemo<Link[]>(
    () => [
      ...d.good.map((_, i) => ({ from: `g${i}`, to: "site", kind: "good" })),
      ...d.bad.map((_, i) => ({ from: `b${i}`, to: "site", kind: "bad" })),
    ],
    [d.good, d.bad],
  );
  const { w, h, paths } = useConnectors(ref, links);
  return (
    <div className="xv-auth" ref={ref}>
      <svg className="xv-links" width={w} height={h} viewBox={`0 0 ${w || 1} ${h || 1}`} aria-hidden="true">
        {paths.map((p, i) => (
          <g key={p.key}>
            <path
              d={p.d}
              pathLength={p.kind === "bad" ? undefined : 1}
              className={`xv-link xv-link--${p.kind}`}
              style={vars({ "--i": i })}
            />
            {p.kind === "bad" && (
              <path
                className="xv-link__cross"
                d={`M${p.mid[0] - 5},${p.mid[1] - 5} L${p.mid[0] + 5},${p.mid[1] + 5} M${p.mid[0] + 5},${p.mid[1] - 5} L${p.mid[0] - 5},${p.mid[1] + 5}`}
              />
            )}
          </g>
        ))}
      </svg>
      <p className="sr-only">{d.summary}</p>
      <div className="xv-auth__col xv-auth__col--good">
        <p className="xv-k">{d.goodLabel}</p>
        <ul role="list">
          {d.good.map((g, i) => (
            <li key={g} data-node={`g${i}`} className="xv-chip xv-chip--good" style={vars({ "--i": i })}>
              {g}
            </li>
          ))}
        </ul>
      </div>
      <div className="xv-auth__site" data-node="site">
        {d.site}
      </div>
      <div className="xv-auth__col xv-auth__col--bad">
        <p className="xv-k">{d.badLabel}</p>
        <ul role="list">
          {d.bad.map((b, i) => (
            <li key={b} data-node={`b${i}`} className="xv-chip xv-chip--bad" style={vars({ "--i": i })}>
              {b}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ── 10 · Mesure : un tableau de bord sobre ──────────────────────────── */

function Dashboard({ d }: { d: SeoVisuals["dashboard"] }) {
  const W = 600;
  const H = 200;
  const last = d.clicks.length - 1;
  const top = Math.max(...d.clicks) * 1.12;
  const points = d.clicks.map((v, i) => [(i / last) * W, H - (v / top) * H] as const);
  const line = points.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  return (
    <div className="xv-dash">
      <dl className="xv-dash__kpis">
        {d.kpis.map((k, i) => (
          <div key={k.label} style={vars({ "--i": i })}>
            <dt>{k.label}</dt>
            <dd>
              <span className="xv-dash__value">{k.value}</span>
              {k.note && <span className="xv-dash__note">{k.note}</span>}
            </dd>
          </div>
        ))}
      </dl>
      <div className="xv-dash__chart">
        <p className="xv-k">{d.chartLabel}</p>
        <p className="sr-only">{d.summary}</p>
        <div className="xv-dash__plot" aria-hidden="true">
          <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
            <path className="xv-dash__area" d={`${line} L${W},${H} L0,${H} Z`} />
            <path className="xv-dash__line" d={line} pathLength={1} />
          </svg>
          {d.events.map((e, i) => (
            <span key={e.text} className="xv-dash__event" style={vars({ "--x": e.month / last, "--i": i })}>
              <span>
                <b>{i + 1}</b>
                <span className="xv-dash__event-text">{e.text}</span>
              </span>
            </span>
          ))}
        </div>
        <div className="xv-dash__months" aria-hidden="true">
          {d.months.map((m, i) => (
            <span key={i}>{m}</span>
          ))}
        </div>
        {/* Petit écran : les repères deviennent des numéros, expliqués ici */}
        <ol className="xv-dash__legend" role="list" aria-hidden="true">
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
