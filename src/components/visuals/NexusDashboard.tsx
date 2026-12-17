"use client";

import { useId, useState } from "react";
import type { Locale } from "@/lib/i18n";

/** Prototype interactif du tableau de bord Nexus — toutes les données sont fictives. */

type Period = "7" | "30" | "90";

const t = {
  fr: {
    agency: "Agence",
    projects: "Projets",
    requests: "Demandes",
    team: "Équipe",
    reports: "Rapports",
    title: "Vue agence",
    period: "Période",
    days: "j",
    active: "Projets actifs",
    atRisk: "À risque",
    pending: "Demandes en attente",
    load: "Charge moyenne",
    chartTitle: "Tâches terminées vs prévues",
    done: "Terminées",
    planned: "Prévues",
    riskTitle: "À surveiller",
    workload: "Charge de l'équipe",
    fictional: "Données fictives",
    status: { risk: "À risque", late: "En retard", ok: "En bonne voie" },
  },
  en: {
    agency: "Agency",
    projects: "Projects",
    requests: "Requests",
    team: "Team",
    reports: "Reports",
    title: "Agency view",
    period: "Period",
    days: "d",
    active: "Active projects",
    atRisk: "At risk",
    pending: "Pending requests",
    load: "Average load",
    chartTitle: "Tasks done vs planned",
    done: "Done",
    planned: "Planned",
    riskTitle: "Watch list",
    workload: "Team workload",
    fictional: "Fictional data",
    status: { risk: "At risk", late: "Late", ok: "On track" },
  },
};

const data: Record<Period, { kpi: [number, number, number, number]; done: number[]; planned: number[] }> = {
  "7": { kpi: [12, 2, 5, 82], done: [6, 9, 7, 11, 8, 4, 10], planned: [8, 9, 9, 10, 9, 6, 10] },
  "30": { kpi: [14, 3, 9, 88], done: [28, 34, 31, 39, 36, 42, 38, 45], planned: [32, 35, 36, 38, 40, 42, 44, 46] },
  "90": { kpi: [17, 3, 11, 79], done: [90, 104, 98, 121, 117, 130, 126, 140, 136, 151, 149, 158], planned: [100, 105, 110, 115, 120, 125, 130, 135, 140, 145, 150, 155] },
};

const watch = [
  { name: "Boulangerie Moulin", cause: { fr: "Contenus client manquants", en: "Missing client content" }, state: "risk" as const, due: "J-3" },
  { name: "Cabinet Ortho+", cause: { fr: "Retour maquette en attente", en: "Waiting for mock-up feedback" }, state: "late" as const, due: "J+2" },
  { name: "Fiduciaire Lac", cause: { fr: "Livré, en recette", en: "Delivered, in review" }, state: "ok" as const, due: "J-9" },
];

const team = [
  { name: "Sarah", load: 72 },
  { name: "Tom", load: 96 },
  { name: "Inès", load: 64 },
  { name: "Léo", load: 81 },
];

function path(values: number[], w: number, h: number, max: number) {
  const step = w / (values.length - 1);
  return values.map((v, i) => `${i === 0 ? "M" : "L"}${(i * step).toFixed(1)} ${(h - (v / max) * h).toFixed(1)}`).join(" ");
}

export function NexusDashboard({ locale, interactive = true }: { locale: Locale; interactive?: boolean }) {
  const l = t[locale];
  const [period, setPeriod] = useState<Period>("30");
  const [hover, setHover] = useState<number | null>(null);
  const titleId = useId();
  const d = data[period];
  const max = Math.max(...d.done, ...d.planned) * 1.15;
  const W = 520;
  const H = 150;
  const step = W / (d.done.length - 1);
  const kpis = [
    { label: l.active, value: String(d.kpi[0]) },
    { label: l.atRisk, value: String(d.kpi[1]), tone: "risk" },
    { label: l.pending, value: String(d.kpi[2]) },
    { label: l.load, value: `${d.kpi[3]} %` },
  ];

  return (
    <div className="nx" aria-labelledby={titleId}>
      <aside className="nx__side" aria-hidden="true">
        <span className="nx__brand">
          <i />
          Nexus
        </span>
        {[l.agency, l.projects, l.requests, l.team, l.reports].map((item, i) => (
          <span key={item} className={`nx__nav${i === 0 ? " is-active" : ""}`}>
            {item}
          </span>
        ))}
      </aside>
      <div className="nx__main">
        <div className="nx__head">
          <div>
            <p id={titleId} className="nx__title">
              {l.title}
            </p>
            <span className="nx__fictional">{l.fictional}</span>
          </div>
          <div className="nx__seg" role="group" aria-label={l.period}>
            {(["7", "30", "90"] as Period[]).map((p) =>
              interactive ? (
                <button
                  key={p}
                  type="button"
                  aria-pressed={period === p}
                  onClick={() => {
                    setPeriod(p);
                    setHover(null);
                  }}
                >
                  {p} {l.days}
                </button>
              ) : (
                <span key={p} className="nx__seg-item" data-pressed={period === p}>
                  {p} {l.days}
                </span>
              ),
            )}
          </div>
        </div>

        <div className="nx__kpis">
          {kpis.map((k) => (
            <div key={k.label} className={`nx__kpi${k.tone ? ` nx__kpi--${k.tone}` : ""}`}>
              <span>{k.label}</span>
              <b>{k.value}</b>
            </div>
          ))}
        </div>

        <div className="nx__grid">
          <div className="nx__card nx__chart">
            <div className="nx__card-head">
              <span>{l.chartTitle}</span>
              <span className="nx__legend">
                <i className="nx__dot nx__dot--done" /> {l.done} <i className="nx__dot nx__dot--plan" /> {l.planned}
              </span>
            </div>
            <svg
              viewBox={`0 0 ${W} ${H + 10}`}
              className="nx__svg"
              role="img"
              aria-label={`${l.chartTitle} — ${period} ${l.days}`}
              onMouseLeave={() => setHover(null)}
            >
              {[0.25, 0.5, 0.75].map((g) => (
                <line key={g} x1="0" x2={W} y1={H * g} y2={H * g} className="nx__gridline" />
              ))}
              <path d={path(d.planned, W, H, max)} className="nx__line nx__line--plan" />
              <path d={`${path(d.done, W, H, max)} L${W} ${H} L0 ${H} Z`} className="nx__area" />
              <path d={path(d.done, W, H, max)} className="nx__line nx__line--done" />
              {interactive &&
                d.done.map((_, i) => (
                  <rect
                    key={i}
                    x={i * step - step / 2}
                    y="0"
                    width={step}
                    height={H}
                    fill="transparent"
                    onMouseEnter={() => setHover(i)}
                  />
                ))}
              {hover !== null && (
                <g className="nx__tip">
                  <line x1={hover * step} x2={hover * step} y1="0" y2={H} />
                  <circle cx={hover * step} cy={H - (d.done[hover]! / max) * H} r="4" />
                  <text x={Math.min(W - 90, Math.max(4, hover * step + 8))} y="16">
                    {l.done} {d.done[hover]} · {l.planned} {d.planned[hover]}
                  </text>
                </g>
              )}
            </svg>
          </div>

          <div className="nx__card">
            <div className="nx__card-head">
              <span>{l.riskTitle}</span>
            </div>
            <ul className="nx__watch" role="list">
              {watch.map((w) => (
                <li key={w.name}>
                  <span className={`nx__status nx__status--${w.state}`}>
                    <i aria-hidden="true">{w.state === "ok" ? "✓" : "!"}</i>
                    {l.status[w.state]}
                  </span>
                  <b>{w.name}</b>
                  <span className="nx__cause">{w.cause[locale]}</span>
                  <span className="nx__due">{w.due}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="nx__card nx__team">
            <div className="nx__card-head">
              <span>{l.workload}</span>
            </div>
            {team.map((m) => (
              <div key={m.name} className="nx__member">
                <span>{m.name}</span>
                <span className="nx__bar">
                  <i style={{ width: `${m.load}%` }} className={m.load > 90 ? "is-over" : undefined} />
                </span>
                <b>{m.load}%</b>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
