"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type ComponentType, type CSSProperties } from "react";
import { isExperienceId, type ExperienceContent, type ExperienceId } from "@/content/experiences/types";
import type { Locale } from "@/lib/i18n";
import type { ExperienceDialogProps } from "./ExperienceDialog";

/**
 * Bandeau « Méthodes » de l'accueil : S·E·O, S·E·A et S·E·M, une ligne par méthode. Le mot
 * tapé n'importe où sur la page (hors champ de saisie) ouvre sa méthode ; les trois mots
 * partagent « S-E », c'est la troisième lettre qui choisit. Le bouton de chaque ligne fait de
 * même sans clavier. La fenêtre et le contenu ne se chargent qu'à ce moment, une langue à la
 * fois. Liens directs : /fr#seo, /fr#sea, /fr#sem.
 */

/** Au-delà, les lettres tapées ne comptent plus ensemble. */
const PAUSE_MS = 1500;

const loaders: Record<ExperienceId, Record<Locale, () => Promise<{ default: ExperienceContent }>>> = {
  seo: {
    fr: () => import("@/content/experiences/seo.fr"),
    en: () => import("@/content/experiences/seo.en"),
  },
  sea: {
    fr: () => import("@/content/experiences/sea.fr"),
    en: () => import("@/content/experiences/sea.en"),
  },
  sem: {
    fr: () => import("@/content/experiences/sem.fr"),
    en: () => import("@/content/experiences/sem.en"),
  },
};

type Loaded = { Dialog: ComponentType<ExperienceDialogProps>; content: ExperienceContent };

export interface ExperienceBandLabels {
  label: string;
  lines: string[];
  keyboard: string;
  touch: string;
  open: string;
  loading: string;
  items: { id: string; name: string; label: string; title: string; line: string; meta: string; openLabel: string }[];
}

export function ExperienceBand({
  locale,
  labels,
  contactId,
  caseHref,
}: {
  locale: Locale;
  labels: ExperienceBandLabels;
  contactId: string;
  caseHref: string;
}) {
  const items = useMemo(
    () => labels.items.flatMap((item) => (isExperienceId(item.id) ? [{ ...item, id: item.id }] : [])),
    [labels.items],
  );
  const words = useMemo(() => items.map((item) => item.id), [items]);
  const methods = useMemo(() => items.map((item) => ({ id: item.id, name: item.label })), [items]);

  const [typed, setTyped] = useState<Partial<Record<ExperienceId, number>>>({});
  const [active, setActive] = useState<ExperienceId | null>(null);
  const [loading, setLoading] = useState<ExperienceId | null>(null);
  const [loaded, setLoaded] = useState<Loaded | null>(null);
  const busy = useRef(false);
  const shown = useRef<ExperienceId | null>(null);
  const cache = useRef(new Map<ExperienceId, Promise<Loaded>>());

  const load = useCallback(
    (id: ExperienceId) => {
      let pending = cache.current.get(id);
      if (!pending) {
        pending = Promise.all([import("./ExperienceDialog"), loaders[id][locale]()]).then(([dialog, content]) => ({
          Dialog: dialog.ExperienceDialog,
          content: content.default,
        }));
        pending.catch(() => cache.current.delete(id));
        cache.current.set(id, pending);
      }
      return pending;
    },
    [locale],
  );

  const preload = useCallback(
    (id: ExperienceId) => {
      load(id).catch(() => {});
    },
    [load],
  );

  const show = useCallback(
    async (id: ExperienceId) => {
      setLoading(id);
      try {
        setLoaded(await load(id));
        setActive(id);
        shown.current = id;
        if (window.location.hash !== `#${id}`) window.history.replaceState(window.history.state, "", `#${id}`);
        return true;
      } catch {
        return false;
      } finally {
        setLoading(null);
      }
    },
    [load],
  );

  const open = useCallback(
    async (id: ExperienceId) => {
      if (busy.current) return;
      busy.current = true;
      if (!(await show(id))) busy.current = false;
    },
    [show],
  );

  const exit = useCallback(() => {
    busy.current = false;
    shown.current = null;
    setActive(null);
    setTyped({});
    if (words.some((w) => window.location.hash === `#${w}`)) {
      window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
    }
  }, [words]);

  // S-E-O ou S-E-A tapé n'importe où (sauf dans un champ, ou avec Ctrl / Cmd / Alt)
  useEffect(() => {
    let buffer = "";
    let last = 0;
    let reset: number | undefined;
    const size = Math.max(...words.map((w) => w.length));
    const onKey = (event: KeyboardEvent) => {
      if (busy.current || event.defaultPrevented || event.repeat || event.isComposing) return;
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const el = event.target as HTMLElement | null;
      if (el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))) return;
      if (event.key.length !== 1) return; // Maj, Tab, flèches : ni comptées, ni remises à zéro
      if (event.timeStamp - last > PAUSE_MS) buffer = "";
      last = event.timeStamp;
      buffer = (buffer + event.key.toLowerCase()).slice(-size);
      const next: Partial<Record<ExperienceId, number>> = {};
      let full: ExperienceId | null = null;
      for (const w of words) {
        let n = w.length;
        while (n > 0 && !buffer.endsWith(w.slice(0, n))) n--;
        next[w] = n;
        if (n === w.length) full = w;
      }
      setTyped(next);
      window.clearTimeout(reset);
      if (full) {
        buffer = "";
        void open(full);
        return;
      }
      for (const w of words) if ((next[w] ?? 0) >= 2) preload(w);
      reset = window.setTimeout(() => setTyped({}), PAUSE_MS);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(reset);
    };
  }, [words, open, preload]);

  // Liens directs (#seo, #sea), au chargement ou plus tard ; fenêtre ouverte : on change de méthode
  useEffect(() => {
    const check = () => {
      const id = window.location.hash.slice(1);
      if (!isExperienceId(id) || !words.includes(id)) return;
      if (shown.current && shown.current !== id) void show(id);
      else void open(id);
    };
    const first = window.setTimeout(check, 0);
    window.addEventListener("hashchange", check);
    return () => {
      window.clearTimeout(first);
      window.removeEventListener("hashchange", check);
    };
  }, [open, show, words]);

  const lit = (id: ExperienceId) => (active === id || loading === id ? id.length : (typed[id] ?? 0));

  return (
    <section id="methodes" className="sx-hint" aria-labelledby="sx-hint-title">
      <div className="container grid sx-hint__inner">
        <p className="label sx-hint__label">{labels.label}</p>
        <h2 id="sx-hint-title" className="sx-hint__title serif">
          {labels.lines.map((line) => (
            <span key={line}>{line} </span>
          ))}
        </h2>
        <p className="sx-hint__how">
          <span className="sx-hint__keyboard">{labels.keyboard}</span>
          <span className="sx-hint__touch">{labels.touch}</span>
        </p>
        <ul className="sx-hint__list" role="list">
          {items.map((item, row) => (
            <li key={item.id} id={item.id} className="sx-hint__item" style={{ "--row": row } as CSSProperties}>
              {/* Les touches : décor qui réagit à la frappe ; un clic les « tape » aussi (souris, tactile) */}
              <div className="sx-hint__keys" aria-hidden="true" data-reveal onClick={() => void open(item.id)}>
                {item.id
                  .toUpperCase()
                  .split("")
                  .map((k, i) => (
                    <span key={i} className={`sx-key${lit(item.id) > i ? " is-on" : ""}`} style={{ "--i": i } as CSSProperties}>
                      <span className="sx-key__cap">{k}</span>
                    </span>
                  ))}
              </div>
              <div className="sx-hint__text">
                <p className="sx-hint__name">
                  <b>{item.name}</b> {item.title}
                </p>
                <p className="sx-hint__line">{item.line}</p>
              </div>
              <span className="sx-hint__meta">{item.meta}</span>
              <button
                type="button"
                className="btn btn--ghost sx-hint__open"
                aria-haspopup="dialog"
                onClick={() => void open(item.id)}
                onPointerEnter={() => preload(item.id)}
                onFocus={() => preload(item.id)}
              >
                {loading === item.id ? labels.loading : labels.open}
                <span className="sr-only"> {item.openLabel}</span> <span className="btn__arrow" aria-hidden="true">→</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      {active && loaded && (
        <loaded.Dialog
          content={loaded.content}
          methods={methods}
          onSwitch={(id) => void show(id)}
          onExit={exit}
          contactId={contactId}
          caseHref={caseHref}
        />
      )}
    </section>
  );
}
