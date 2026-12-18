"use client";

import { useEffect, useRef, useState } from "react";

export interface PromiseSplitLabels {
  design: string;
  code: string;
  /** Nom du cadre sur la maquette. */
  frame: string;
  /** Onglets de l'éditeur. */
  file: string;
  css: string;
  /** Nom du curseur (clavier, lecteurs d'écran). */
  slider: string;
  /** « {design} % interface, {code} % code » */
  value: string;
  caption: string;
  card: { eyebrow: string; title: string; text: string; team: string; cta: string };
}

type Token = [kind: string, text: string];

/** Le code de la carte, jeton par jeton (coloration faite à la main : pas de bibliothèque pour 13 lignes). */
function codeLines(card: PromiseSplitLabels["card"]): Token[][] {
  const open = (tag: string, attrs: Token[] = []): Token[] => [["p", "<"], ["t", tag], ...attrs, ["p", ">"]];
  const close = (tag: string): Token[] => [["p", "</"], ["t", tag], ["p", ">"]];
  const attr = (name: string, value: string): Token[] => [["x", " "], ["a", name], ["p", "="], ["s", `"${value}"`]];
  return [
    [["k", "export function "], ["f", "DiscoveryCall"], ["p", "() {"]],
    [["x", "  "], ["k", "return"], ["p", " ("]],
    [["x", "    "], ...open("article", attr("className", "card"))],
    [["x", "      "], ...open("p", attr("className", "eyebrow")), ["x", card.eyebrow], ...close("p")],
    [["x", "      "], ...open("h3"), ["x", card.title], ...close("h3")],
    [["x", "      "], ...open("p"), ["x", card.text], ...close("p")],
    [["x", "      "], ["p", "<"], ["c", "Team"], ...attr("name", card.team), ["p", " />"]],
    [["x", "      "], ["p", "<"], ["t", "a"], ...attr("className", "btn"), ["x", " "], ["a", "href"], ["p", "={"], ["x", "nextline.call"], ["p", "}>"]],
    [["x", "        "], ["x", `${card.cta} →`]],
    [["x", "      "], ...close("a")],
    [["x", "    "], ...close("article")],
    [["x", "  "], ["p", ");"]],
    [["p", "}"]],
  ];
}

const clamp = (n: number) => Math.min(100, Math.max(0, n));

/**
 * « Une interface est une promesse. Le code est ce qui permet de la tenir. »
 * La même carte, en maquette à gauche et en code à droite, superposées au même endroit :
 * la poignée fait passer de l'une à l'autre (souris, doigt, ou flèches du clavier sur le curseur).
 * À la première apparition, la poignée fait un aller-retour pour montrer qu'elle se déplace
 * (animation CSS d'une propriété enregistrée, sauf si le système demande moins d'animations).
 */
export function PromiseSplit({ labels }: { labels: PromiseSplitLabels }) {
  const [split, setSplit] = useState(56);
  const [hint, setHint] = useState<"wait" | "play" | "done">("wait");
  const figureRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const press = useRef<{ x: number; touch: boolean; active: boolean } | null>(null);

  useEffect(() => {
    const el = figureRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setHint((h) => (h === "wait" ? "play" : h));
        io.disconnect();
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const at = (clientX: number) => {
    const r = stageRef.current?.getBoundingClientRect();
    if (!r || r.width === 0) return split;
    return Math.round(clamp(((clientX - r.left) / r.width) * 100) * 10) / 10;
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    const touch = e.pointerType !== "mouse";
    press.current = { x: e.clientX, touch, active: !touch };
    setHint("done");
    if (!touch) {
      // Souris : la poignée saute sous le pointeur et le suit, sans sélectionner de texte.
      e.preventDefault();
      e.currentTarget.setPointerCapture(e.pointerId);
      setSplit(at(e.clientX));
    }
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const p = press.current;
    if (!p) return;
    if (!p.active) {
      // Doigt : on attend un geste horizontal (un geste vertical fait défiler la page, touch-action: pan-y).
      if (Math.abs(e.clientX - p.x) < 6) return;
      p.active = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    setSplit(at(e.clientX));
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const p = press.current;
    press.current = null;
    // Simple toucher : la poignée va là où l'on a tapé.
    if (p && p.touch && !p.active) setSplit(at(e.clientX));
  };

  const rounded = Math.round(split);
  const valueText = labels.value.replace("{design}", String(rounded)).replace("{code}", String(100 - rounded));
  const lines = codeLines(labels.card);

  return (
    <figure
      ref={figureRef}
      className="ps"
      data-hint={hint}
      style={{ "--ps": `${split}%` } as React.CSSProperties}
      onAnimationEnd={(e) => {
        if (e.animationName === "ps-hint") setHint("done");
      }}
    >
      <div
        ref={stageRef}
        className="ps__stage"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (press.current = null)}
      >
        <div className="ps__inner">
          {/* Maquette : la carte sélectionnée sur un plan de travail */}
          <div className="ps__layer ps__layer--design" aria-hidden="true">
            <div className="ps__card">
              <span className="ps__frame">{labels.frame}</span>
              <span className="ps__select">
                <i />
                <i />
                <i />
                <i />
                <b className="ps__size">352 × 248</b>
              </span>
              <span className="ps__eyebrow">{labels.card.eyebrow}</span>
              <span className="ps__title">{labels.card.title}</span>
              <span className="ps__text">{labels.card.text}</span>
              <span className="ps__team">
                <span className="ps__avatars">
                  <i>FS</i>
                  <i>MD</i>
                </span>
                {labels.card.team}
              </span>
              <span className="ps__btn">
                {labels.card.cta} <span>→</span>
              </span>
            </div>
            <span className="ps__tag ps__tag--design">{labels.design}</span>
          </div>

          {/* Code : les mêmes éléments, ligne par ligne, à l'endroit où ils sont dessinés */}
          <div className="ps__layer ps__layer--code" aria-hidden="true">
            <span className="ps__tabs">
              <span className="ps__tab is-on">{labels.file}</span>
              <span className="ps__tab">{labels.css}</span>
            </span>
            <span className="ps__code">
              {lines.map((tokens, i) => (
                <span key={i} className={`ps__line${i === 4 ? " is-current" : ""}`}>
                  <span className="ps__ln">{i + 1}</span>
                  {tokens.map(([kind, text], j) => (
                    <span key={j} className={`tk-${kind}`}>
                      {text}
                    </span>
                  ))}
                </span>
              ))}
            </span>
            <span className="ps__tag ps__tag--code">{labels.code}</span>
          </div>

          <span className="ps__handle" aria-hidden="true">
            <span className="ps__knob">
              <svg viewBox="0 0 24 24">
                <path d="M9 7l-5 5 5 5M15 7l5 5-5 5" />
              </svg>
            </span>
          </span>
        </div>

        <input
          className="ps__range"
          type="range"
          min={0}
          max={100}
          step={1}
          value={rounded}
          aria-label={labels.slider}
          aria-valuetext={valueText}
          onChange={(e) => {
            setHint("done");
            setSplit(Number(e.target.value));
          }}
        />
      </div>
      <figcaption className="ps__caption">{labels.caption}</figcaption>
    </figure>
  );
}
