"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { ShrinkToFit } from "@/components/ui/FitText";

export interface ExpertiseGroupView {
  key: string;
  title: string;
  count: string;
  skills: { name: string; proofs: { label: string; href: string }[] }[];
}

/**
 * Index d'expertise : chaque domaine est un grand mot dont la largeur (axe wdth)
 * s'étire à l'ouverture. Accordéon accessible (boutons + aria-expanded).
 */
export function ExpertiseIndex({
  groups,
  provenBy,
  nothingYet,
}: {
  groups: ExpertiseGroupView[];
  provenBy: string;
  /** Compétence sans projet à montrer (Figma) : où elle a été pratiquée. */
  nothingYet: string;
}) {
  const [open, setOpen] = useState(0);
  const base = useId();

  return (
    <div className="xp">
      {groups.map((group, i) => {
        const isOpen = open === i;
        const panelId = `${base}-panel-${i}`;
        const buttonId = `${base}-button-${i}`;
        return (
          <div key={group.key} className="xp__group" data-open={isOpen}>
            <h3 className="xp__heading">
              <button
                id={buttonId}
                type="button"
                className="xp__button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? -1 : i)}
              >
                <span className="xp__index">0{i + 1}</span>
                <span className="xp__word">
                  <ShrinkToFit>{group.title}</ShrinkToFit>
                </span>
                <span className="xp__count">{group.count}</span>
                <span className="xp__sign" aria-hidden="true" />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className="xp__panel"
            >
              {/* Fermé = masqué en CSS (pas d'attribut hidden) : le texte reste dans le HTML pour Google. */}
              <ul className="xp__skills" role="list">
                {group.skills.map((skill) => (
                  <li key={skill.name} className="xp__skill">
                    <span className="xp__skill-name">{skill.name}</span>
                    {skill.proofs.length > 0 ? (
                      <span className="xp__proofs">
                        <span className="sr-only">{provenBy} : </span>
                        {skill.proofs.map((proof) => (
                          <Link key={proof.href + proof.label} href={proof.href} className="xp__proof">
                            {proof.label}
                          </Link>
                        ))}
                      </span>
                    ) : (
                      <span className="xp__proofs xp__proofs--none muted">{nothingYet}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );
      })}
    </div>
  );
}
