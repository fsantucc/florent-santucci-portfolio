import { pycraftSample } from "@/content/projects/pycraft/meta";
import { highlight } from "@/lib/highlight";
import type { Locale } from "@/lib/i18n";

/**
 * PyCraft — le même programme dans l'éditeur et rejoué dans le monde.
 * Les correspondances (plan holographique, étiquette « z : Zombie », bulle
 * « health : 100 → 80 », tour « pile d'appels », print qui sort en bulle)
 * sont celles décrites dans le README du jeu. Dessin abstrait, pas une capture.
 */
export function PycraftWorld({ locale }: { locale: Locale }) {
  const fr = locale === "fr";
  const lines = pycraftSample.split("\n");
  const current = lines.length; // dernière ligne : z.hit(20)
  return (
    <div className="pc-world">
      <div className="pc-editor">
        <div className="pc-editor__tabs" aria-hidden="true">
          <span className="is-active">zombie.py</span>
          <span>main.py</span>
        </div>
        <pre className="pc-editor__code">
          {lines.map((line, i) => (
            <span key={i} className={`pc-editor__line${i + 1 === current ? " is-current" : ""}`}>
              <span className="pc-editor__num" aria-hidden="true">
                {i + 1}
              </span>
              <code>{line ? highlight(line, "python") : " "}</code>
            </span>
          ))}
        </pre>
        <div className="pc-editor__player" aria-hidden="true">
          <span>⏮</span>
          <span>◀</span>
          <span className="is-on">▶</span>
          <span>▶|</span>
          <span>⏭</span>
          <i className="pc-editor__track">
            <b />
          </i>
        </div>
      </div>

      <div className="pc-scene">
        <span className="pc-scene__zone">{fr ? "Zone de création" : "Creation area"}</span>

        <div className="pc-plan">
          <span className="pc-plan__kind">class</span>
          <b>Zombie</b>
          <span className="pc-plan__row">__init__()</span>
          <span className="pc-plan__row">hit(damage)</span>
        </div>

        <svg className="pc-scene__beam" viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true">
          <path d="M2 4 C 40 4, 60 56, 98 56" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" vectorEffect="non-scaling-stroke" />
        </svg>

        <div className="pc-entity">
          <span className="pc-entity__bubble">health : 100 → 80</span>
          <span className="pc-entity__say">Aïe !</span>
          <svg className="pc-entity__cube" viewBox="0 0 60 64" aria-hidden="true">
            <path d="M30 2 58 17 30 32 2 17Z" className="pc-cube__top" />
            <path d="M2 17 30 32 30 62 2 47Z" className="pc-cube__left" />
            <path d="M58 17 30 32 30 62 58 47Z" className="pc-cube__right" />
          </svg>
          <span className="pc-entity__label">z : Zombie</span>
          <span className="pc-entity__hp" aria-hidden="true">
            <i />
          </span>
        </div>

        <div className="pc-stack">
          <span className="pc-stack__title">{fr ? "Pile d'appels" : "Call stack"}</span>
          <span className="pc-stack__block is-top">z.hit(20)</span>
          <span className="pc-stack__block">&lt;module&gt;</span>
        </div>

        <div className="pc-scene__ground" aria-hidden="true" />

        <p className="pc-scene__log">
          <span>{fr ? "Journal" : "Log"}</span> {fr ? "z.hit(20) : health passe de 100 à 80, print « Aïe ! »" : "z.hit(20): health goes from 100 to 80, prints “Aïe !”"}
        </p>
      </div>
    </div>
  );
}

/** Les quatre actes (un par sujet Python du cursus 42) et la grande finale, d'après le README. */
export function PycraftActs({ locale }: { locale: Locale }) {
  const fr = locale === "fr";
  const acts = [
    {
      n: "I",
      name: "Les Fondations",
      subject: "python00",
      notions: fr
        ? ["fonctions", "input", "conditions", "boucles", "récursion"]
        : ["functions", "input", "conditions", "loops", "recursion"],
    },
    {
      n: "II",
      name: "L'Ère des Créateurs",
      subject: "python01",
      notions: fr ? ["classes", "objets", "héritage", "super()"] : ["classes", "objects", "inheritance", "super()"],
    },
    {
      n: "III",
      name: "Les Terres Instables",
      subject: "python02",
      notions: fr
        ? ["exceptions", "raise", "finally", "erreurs perso"]
        : ["exceptions", "raise", "finally", "custom errors"],
    },
    {
      n: "IV",
      name: "Le Royaume des Données",
      subject: "python03",
      notions: fr
        ? ["listes", "dicts", "sets", "générateurs", "compréhensions"]
        : ["lists", "dicts", "sets", "generators", "comprehensions"],
    },
  ];
  return (
    <div className="pc-acts">
      <ol className="pc-acts__list" role="list">
        {acts.map((act, i) => (
          <li key={act.n} className="pc-act" style={{ "--i": i } as React.CSSProperties}>
            <span className="pc-act__blocks" aria-hidden="true">
              {Array.from({ length: i + 1 }, (_, k) => (
                <i key={k} />
              ))}
            </span>
            <span className="pc-act__n">{fr ? `Acte ${act.n}` : `Act ${act.n}`}</span>
            <b className="pc-act__name">{act.name}</b>
            <span className="pc-act__subject">{act.subject}</span>
            <span className="pc-act__notions">
              {act.notions.map((notion) => (
                <span key={notion}>{notion}</span>
              ))}
            </span>
          </li>
        ))}
      </ol>
      <div className="pc-acts__finale">
        <b>{fr ? "Grande finale" : "Grand finale"}</b>
        <span>{fr ? "les quatre actes mélangés" : "all four acts mixed"}</span>
        <span className="pc-acts__total">{fr ? "13 régions · 43 niveaux" : "13 regions · 43 levels"}</span>
      </div>
    </div>
  );
}
