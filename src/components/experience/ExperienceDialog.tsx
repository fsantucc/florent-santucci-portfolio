"use client";

import Link from "next/link";
import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
  type PointerEvent,
} from "react";
import type { ExperienceContent, ExperienceId } from "@/content/experiences/types";
import { SeaVisual } from "./SeaVisuals";
import { SemFinale, SemVisual } from "./SemVisuals";
import { SeoVisual } from "./SeoVisuals";
import "@/styles/experience-window.css";
import { MethodSystem, pad } from "./shared";

export interface ExperienceMethod {
  id: ExperienceId;
  /** « Méthode SEO » : nom du bouton dans le sélecteur. */
  name: string;
}

export interface ExperienceDialogProps {
  content: ExperienceContent;
  /** Toutes les méthodes disponibles (sélecteur SEO / SEA en tête de fenêtre). */
  methods: ExperienceMethod[];
  /** Passer à une autre méthode sans fermer la fenêtre. */
  onSwitch: (id: ExperienceId) => void;
  /** Appelée quand la fenêtre se ferme (bouton, Échap, lien vers le contact). */
  onExit: () => void;
  /** id de la section contact de l'accueil. */
  contactId: string;
  /** Étude de cas où la méthode SEO est appliquée en entier. */
  caseHref: string;
}

/**
 * La fenêtre des expériences : une carte à la fois, au centre d'une scène sombre.
 * <dialog> natif en mode modal : focus gardé dans la fenêtre, Échap pour fermer, page
 * inerte derrière. Changer de méthode remplace le contenu sans refermer la fenêtre.
 */
export function ExperienceDialog(props: ExperienceDialogProps) {
  const { content, onExit } = props;
  const dialogRef = useRef<HTMLDialogElement>(null);
  const nameId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();
    dialog.querySelector<HTMLElement>("[data-title]")?.focus({ preventScroll: true });
    document.documentElement.classList.add("sx-lock");
    return () => {
      document.documentElement.classList.remove("sx-lock");
      if (dialog.open) dialog.close();
    };
  }, []);

  const close = useCallback(() => dialogRef.current?.close(), []);

  return (
    <dialog ref={dialogRef} className="sx" data-exp={content.id} aria-labelledby={nameId} onClose={onExit}>
      {/* Une méthode = un cadre : en changer repart de la première étape, rideau compris */}
      <ExperienceFrame key={content.id} {...props} nameId={nameId} close={close} />
    </dialog>
  );
}

function StepVisual({ content, index }: { content: ExperienceContent; index: number }) {
  if (content.id === "seo") {
    const step = content.steps[index];
    return step ? <SeoVisual name={step.visual} data={content.visuals} locale={content.locale} /> : null;
  }
  if (content.id === "sem") {
    const step = content.steps[index];
    return step ? <SemVisual name={step.visual} data={content.visuals} locale={content.locale} /> : null;
  }
  const step = content.steps[index];
  return step ? <SeaVisual name={step.visual} data={content.visuals} locale={content.locale} /> : null;
}

function ExperienceFrame({
  content,
  methods,
  onSwitch,
  contactId,
  caseHref,
  nameId,
  close,
}: ExperienceDialogProps & { nameId: string; close: () => void }) {
  const { ui, outro } = content;
  const steps = content.steps as ExperienceContent["steps"][number][];
  const total = steps.length;
  const id = useId();
  const stageRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  // Au montage (ouverture ou changement de méthode), le titre de la première carte prend le focus
  const focusTitle = useRef(true);
  const swipe = useRef<{ x: number; y: number; pointer: number } | null>(null);
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState<"next" | "prev">("next");

  // Nouvelle étape : on revient en haut ; le titre prend le focus si le bouton cliqué a disparu
  useLayoutEffect(() => {
    stageRef.current?.scrollTo({ top: 0 });
    if (focusTitle.current) {
      focusTitle.current = false;
      titleRef.current?.focus({ preventScroll: true });
    }
  }, [index]);

  const go = useCallback(
    (target: number) => {
      const next = Math.max(0, Math.min(total, target));
      if (next === index) return;
      // Le focus était dans la carte qui s'en va : il passe au titre de la suivante
      if (stageRef.current?.contains(document.activeElement)) focusTitle.current = true;
      setDir(next > index ? "next" : "prev");
      setIndex(next);
    },
    [index, total],
  );

  // ← → partout dans la fenêtre (sauf dans un champ ou un curseur, qui s'en servent)
  useEffect(() => {
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      const target = event.target as HTMLElement | null;
      if (target && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))) return;
      if (event.key === "ArrowRight") {
        event.preventDefault();
        go(index + 1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        go(index - 1);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [go, index]);

  const goAndFocus = (target: number) => {
    focusTitle.current = true;
    go(target);
  };

  const toContact = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    close();
    window.requestAnimationFrame(() => {
      const section = document.getElementById(contactId);
      if (!section) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      section.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      section.querySelector<HTMLElement>("a[href], button")?.focus({ preventScroll: true });
    });
  };

  // Balayage horizontal (tactile seulement ; le défilement vertical reste au navigateur)
  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") swipe.current = { x: event.clientX, y: event.clientY, pointer: event.pointerId };
  };
  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const start = swipe.current;
    swipe.current = null;
    if (!start || start.pointer !== event.pointerId) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) > 64 && Math.abs(dx) > Math.abs(dy) * 1.6) go(index + (dx < 0 ? 1 : -1));
  };

  const step = index < total ? steps[index] : undefined;
  const announce = step ? `${ui.step} ${index + 1} ${ui.of} ${total} : ${step.title}` : `${outro.label} : ${outro.title}`;
  // Le SEO commence sur un visuel clair, le SEA sur un visuel sombre ; puis ils alternent
  const dark = content.id === "sea" ? index % 2 === 0 : index % 2 === 1;
  const others = methods.filter((m) => m.id !== content.id);
  const switchLinks = others.length > 0 && (
    <p className="sx-outro__switch">
      {others.map((m) => (
        <button key={m.id} type="button" className="link sx-outro__other" onClick={() => onSwitch(m.id)}>
          {ui.discover.replace("{name}", m.id.toUpperCase())} <span aria-hidden="true">→</span>
        </button>
      ))}
    </p>
  );

  return (
    <>
      <div className="sx__curtain" aria-hidden="true">
        {content.id === "sea" ? (
          <span className="sx__target">
            <i />
            <i />
            <i />
            <i />
            <b />
          </span>
        ) : content.id === "sem" ? (
          /* Deux courants (SEO, SEA) qui se rejoignent, puis montent ensemble */
          <svg className="sx__orchestra" viewBox="0 0 400 260">
            <path className="is-seo" d="M16,236 C130,236 150,150 200,142" pathLength={1} />
            <path className="is-sea" d="M384,236 C270,236 250,150 200,142" pathLength={1} />
            <path className="is-sem" d="M200,142 L200,24" pathLength={1} />
            <circle cx="200" cy="142" r="10" />
          </svg>
        ) : (
          Array.from({ length: 10 }, (_, i) => <i key={i} style={{ "--i": i } as CSSProperties} />)
        )}
      </div>

      <div className="sx__frame">
        <header className="sx__top">
          <div className="sx__methods" role="group" aria-label={ui.methods}>
            {methods.map((m) => (
              <button
                key={m.id}
                type="button"
                className="sx__method"
                aria-pressed={m.id === content.id}
                onClick={() => {
                  if (m.id !== content.id) onSwitch(m.id);
                }}
              >
                <span className="sx__caps" aria-hidden="true">
                  {m.id
                    .toUpperCase()
                    .split("")
                    .map((k, i) => (
                      <kbd key={i}>{k}</kbd>
                    ))}
                </span>
                <span className="sr-only">{m.name}</span>
              </button>
            ))}
          </div>
          <p className="sx__name" id={nameId}>
            {content.name}
          </p>
          <p className="sx__case">{content.example}</p>
          <button type="button" className="sx__close" onClick={close}>
            <span>{ui.close}</span>
            <span className="sx__x" aria-hidden="true" />
          </button>
        </header>

        <nav className="sx__rail" aria-label={ui.rail}>
          <ol role="list" style={{ "--n": total + 1 } as CSSProperties}>
            {steps.map((s, i) => (
              <li key={s.visual}>
                <button
                  type="button"
                  className={`sx__seg${i < index ? " is-done" : ""}`}
                  aria-current={i === index ? "step" : undefined}
                  onClick={() => go(i)}
                >
                  <span className="sx__seg-num" aria-hidden="true">
                    {pad(i + 1)}
                  </span>
                  <span className="sx__seg-name">{s.short}</span>
                </button>
              </li>
            ))}
            <li>
              <button
                type="button"
                className="sx__seg sx__seg--outro"
                aria-current={index === total ? "step" : undefined}
                onClick={() => go(total)}
              >
                <span className="sx__seg-num sx__seg-num--end" aria-hidden="true" />
                <span className="sx__seg-name">{ui.outro}</span>
              </button>
            </li>
          </ol>
        </nav>

        <div
          ref={stageRef}
          className="sx__stage"
          tabIndex={0}
          aria-label={ui.stage}
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={() => {
            swipe.current = null;
          }}
        >
          {step ? (
            <article key={index} className="sx-card" data-dir={dir} aria-labelledby={`${id}-title`}>
              <div className="sx-card__head">
                <span className="sx-card__num" aria-hidden="true">
                  {pad(index + 1)}
                </span>
                <p className="sx-card__kicker">
                  <span>
                    {ui.step} {pad(index + 1)}
                    <span className="sr-only">
                      {" "}
                      {ui.of} {total}
                    </span>{" "}
                    — {step.label}
                  </span>
                </p>
                <h2 id={`${id}-title`} ref={titleRef} className="sx-card__title" tabIndex={-1} data-title>
                  {step.title}
                </h2>
              </div>
              <figure className={`sx-card__visual ${dark ? "xv--dark" : "xv--light"}`}>
                <StepVisual content={content} index={index} />
                <figcaption className="sx-card__caption">{step.caption}</figcaption>
              </figure>
              <div className="sx-card__body">
                <p className="sx-card__lead">{step.lead}</p>
                {step.groups ? (
                  /* Deux listes côte à côte (« Côté SEO » / « Côté SEA ») */
                  <div className="sx-card__groups">
                    {step.groups.map((group, g) => (
                      <div key={group.label} className="sx-card__list">
                        <p className="sx-card__listlabel" id={`${id}-list-${g}`}>
                          {group.label}
                        </p>
                        <ul className="sx-card__items sx-card__items--single" role="list" aria-labelledby={`${id}-list-${g}`}>
                          {group.items.map((item, i) => (
                            <li key={item} style={{ "--i": i + g * 2 } as CSSProperties}>
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="sx-card__list">
                    <p className="sx-card__listlabel" id={`${id}-list`}>
                      {step.listLabel}
                    </p>
                    <ul className="sx-card__items" role="list" aria-labelledby={`${id}-list`}>
                      {step.items.map((item, i) => (
                        <li key={item} style={{ "--i": i } as CSSProperties}>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                <div className="sx-card__message">
                  <p className="sx-card__msglabel">{ui.keyMessage}</p>
                  <p className="sx-card__msg">{step.message}</p>
                </div>
              </div>
            </article>
          ) : (
            <article key="outro" className="sx-card sx-outro" data-dir={dir} aria-labelledby={`${id}-title`}>
              <div className="sx-outro__text">
                <p className="sx-card__kicker">
                  <span>{outro.label}</span>
                </p>
                <h2 id={`${id}-title`} ref={titleRef} className="sx-outro__title" tabIndex={-1} data-title>
                  {/* Une phrase par ligne (« Le SEO construit. Le SEA accélère. Le SEM orchestre. ») */}
                  {outro.title.split(/(?<=\.)\s+/).map((line) => (
                    <span key={line} className="sx-outro__line">
                      {line}{" "}
                    </span>
                  ))}
                </h2>
                <div className="sx-outro__body">
                  {outro.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                <div className="sx-outro__actions">
                  <a href={`#${contactId}`} className="btn sx-outro__cta" onClick={toContact}>
                    {outro.cta} <span className="btn__arrow" aria-hidden="true">→</span>
                  </a>
                  {outro.caseLink && (
                    <Link href={caseHref} className="link sx-outro__case">
                      {outro.caseLink} <span aria-hidden="true">→</span>
                    </Link>
                  )}
                  <button type="button" className="sx-outro__back" onClick={close}>
                    {outro.back}
                  </button>
                </div>
              </div>
              <div className={`sx-outro__visual${outro.finale ? " is-finale" : ""}`}>
                {outro.finale ? (
                  <SemFinale finale={outro.finale} />
                ) : (
                  <MethodSystem
                    steps={steps}
                    phases={outro.phases ?? []}
                    loop={outro.loop ?? ""}
                    label={outro.mapLabel ?? ""}
                    onPick={goAndFocus}
                  />
                )}
              </div>
              {/* Sous le plan : la passerelle vers l'autre méthode (SEO + SEA), ou au moins le lien */}
              {outro.bridge ? (
                <section className="sx-bridge" aria-labelledby={`${id}-bridge`}>
                  <h3 id={`${id}-bridge`} className="sx-bridge__title">
                    {outro.bridge.title}
                  </h3>
                  <ul role="list" className="sx-bridge__points">
                    {outro.bridge.points.map((p, i) => (
                      <li key={p} style={{ "--i": i } as CSSProperties}>
                        {p}
                      </li>
                    ))}
                  </ul>
                  <p className="sx-bridge__note">{outro.bridge.note}</p>
                  {switchLinks}
                </section>
              ) : (
                switchLinks && <div className="sx-outro__next">{switchLinks}</div>
              )}
            </article>
          )}
        </div>

        <footer className="sx__nav">
          <button type="button" className="sx__prev" aria-disabled={index === 0 || undefined} onClick={() => go(index - 1)}>
            <span aria-hidden="true">←</span>
            <span className="sx__prev-label">{ui.prev}</span>
          </button>
          <p className="sx__count" aria-hidden="true">
            {step ? (
              <>
                <b>{pad(index + 1)}</b> / {pad(total)}
              </>
            ) : (
              ui.outro
            )}
          </p>
          <p className="sx__hint">
            <span className="sx__hint-keys">{ui.keys}</span>
            <span className="sx__hint-swipe">{ui.swipe}</span>
          </p>
          {step ? (
            <button type="button" className="btn sx__next" onClick={() => go(index + 1)}>
              {index === total - 1 ? ui.toOutro : ui.next} <span className="btn__arrow" aria-hidden="true">→</span>
            </button>
          ) : (
            <button type="button" className="btn sx__next" onClick={() => goAndFocus(0)}>
              {ui.restart} <span className="btn__arrow" aria-hidden="true">←</span>
            </button>
          )}
        </footer>

        <p className="sr-only" aria-live="polite">
          {announce}
        </p>
      </div>
    </>
  );
}
