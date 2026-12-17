"use client";

import { useEffect, useRef } from "react";

/**
 * ÉLÉMENT SIGNATURE — « Tri »
 *
 * Un champ de colonnes métalliques dessiné en Canvas 2D (projection oblique).
 * Au chargement, les colonnes sont mélangées puis triées par un vrai quicksort,
 * échange par échange. Le curseur réintroduit du désordre localement ; dès qu'il
 * s'arrête, l'algorithme remet tout en ordre. Clin d'œil à push_swap (École 42).
 *
 * Choix technique : pas de three.js (~150 ko) pour un seul objet. Le rendu ne
 * tourne que lorsqu'il se passe quelque chose, se met en pause hors écran,
 * plafonne la densité de pixels et respecte prefers-reduced-motion.
 */

export interface SortFieldLabels {
  shuffle: string;
  sorting: string;
  sorted: string;
  swaps: string;
  description: string;
}

interface SortFieldProps {
  labels: SortFieldLabels;
  /** hero : grand format ; compact : 404 et vignettes */
  variant?: "hero" | "compact";
  autoStart?: boolean;
}

type Swap = [number, number];

const COLORS = {
  front: ["#cfccc5", "#f8f7f3", "#c2bfb7", "#8e8b84"],
  side: ["#6f6d68", "#454440"],
  top: "#fbfaf6",
  accentFront: ["#ff7a57", "#e5421e", "#b9330f", "#8f250a"],
  accentSide: ["#8a240c", "#5e1906"],
  accentTop: "#ff9b80",
  shadow: "rgba(21, 21, 20, 0.07)",
  base: "#151514",
};

function quicksortSwaps(input: number[]): Swap[] {
  const a = [...input];
  const swaps: Swap[] = [];
  const swap = (i: number, j: number) => {
    if (i === j) return;
    [a[i], a[j]] = [a[j]!, a[i]!];
    swaps.push([i, j]);
  };
  const sort = (lo: number, hi: number) => {
    if (lo >= hi) return;
    // pivot médian de trois — évite le pire cas sur des données presque triées
    const mid = (lo + hi) >> 1;
    if (a[mid]! < a[lo]!) swap(mid, lo);
    if (a[hi]! < a[lo]!) swap(hi, lo);
    if (a[mid]! < a[hi]!) swap(mid, hi);
    const pivot = a[hi]!;
    let i = lo;
    for (let j = lo; j < hi; j++) {
      if (a[j]! < pivot) {
        swap(i, j);
        i++;
      }
    }
    swap(i, hi);
    sort(lo, i - 1);
    sort(i + 1, hi);
  };
  sort(0, a.length - 1);
  return swaps;
}

function shuffle(n: number): number[] {
  const a = Array.from({ length: n }, (_, i) => i + 1);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j]!, a[i]!];
  }
  return a;
}

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export function SortField({ labels, variant = "hero", autoStart = true }: SortFieldProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const statusRef = useRef<HTMLSpanElement>(null);
  const api = useRef<{ shuffleAndSort: () => void } | null>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!wrap || !canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;

    // ── état mutable (hors React : rien ne re-rend à chaque image) ──
    let W = 0;
    let H = 0;
    let n = 0;
    let values: number[] = []; // valeur de chaque colonne (id = index)
    let order: number[] = []; // order[slot] = id
    let pos: number[] = []; // position affichée (slot flottant) par id
    let lift: number[] = []; // soulèvement temporaire par id (curseur)
    let queue: Swap[] = [];
    let current: { a: number; b: number; from: [number, number]; t: number; dur: number } | null = null;
    let swapCount = 0;
    let totalSwaps = 0;
    let raf = 0;
    let visible = true;
    let lastTime = 0;
    let idleTimer = 0;
    let dirty = false;
    let scrollScale = 1;
    let pointerSlot = -1;
    let lastDisorder = 0;
    let lastPointerX = 0;
    let started = false;

    const setStatus = (text: string) => {
      if (statusRef.current) statusRef.current.textContent = text;
    };

    const columnsFor = (width: number) => {
      const target = variant === "compact" ? width / 26 : width / 24;
      return Math.max(14, Math.min(variant === "compact" ? 32 : 60, Math.round(target)));
    };

    const init = (count: number, sorted: boolean) => {
      n = count;
      values = sorted ? Array.from({ length: n }, (_, i) => i + 1) : shuffle(n);
      order = values.map((_, i) => i);
      pos = order.map((_, i) => i);
      lift = new Array(n).fill(0);
      queue = [];
      current = null;
    };

    const currentValues = () => order.map((id) => values[id]!);

    const planSort = () => {
      const swaps = quicksortSwaps(currentValues());
      queue = swaps;
      totalSwaps = swaps.length;
      swapCount = 0;
      if (swaps.length) setStatus(`quicksort — ${labels.sorting}`);
      else setStatus(`quicksort — ${labels.sorted}`);
      if (reduced) {
        // pas d'animation : application immédiate
        for (const [i, j] of swaps) [order[i], order[j]] = [order[j]!, order[i]!];
        order.forEach((id, slot) => (pos[id] = slot));
        queue = [];
        setStatus(`quicksort — ${labels.sorted} · ${swaps.length} ${labels.swaps}`);
      }
      kick();
    };

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = rect.width;
      H = rect.height;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = columnsFor(W);
      if (count !== n) {
        const wasSorted = n > 0 && queue.length === 0 && !current;
        init(count, wasSorted || reduced);
        if (!wasSorted && !reduced && n > 0 && started) planSort();
      }
      draw();
    };

    // ── géométrie ──
    const geometry = () => {
      const padX = Math.max(8, W * 0.01);
      const slotW = (W - padX * 2) / (n + 0.6);
      const cw = slotW * 0.7;
      const dx = slotW * 0.55;
      const dy = slotW * 0.3;
      const baseY = H - Math.max(10, H * 0.04);
      const maxH = baseY - dy - Math.max(variant === "hero" ? 44 : 16, H * 0.06);
      return { padX, slotW, cw, dx, dy, baseY, maxH };
    };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      if (!n) return;
      const { padX, slotW, cw, dx, dy, baseY, maxH } = geometry();
      const active = current ? new Set([current.a, current.b]) : null;

      // ombres portées au sol
      ctx.fillStyle = COLORS.shadow;
      for (let id = 0; id < n; id++) {
        const x = padX + pos[id]! * slotW;
        const h = maxH * (0.08 + 0.92 * (values[id]! / n)) * scrollScale + lift[id]!;
        const len = Math.min(h * 0.35, slotW * 3);
        ctx.beginPath();
        ctx.moveTo(x + cw, baseY);
        ctx.lineTo(x + cw + len, baseY - dy * 0.15);
        ctx.lineTo(x + cw + len + dx * 0.5, baseY - dy * 0.6);
        ctx.lineTo(x + cw + dx, baseY - dy);
        ctx.closePath();
        ctx.fill();
      }

      // colonnes, de gauche à droite (la suivante masque la face latérale de la précédente)
      const ids = Array.from({ length: n }, (_, i) => i).sort((p, q) => pos[p]! - pos[q]!);
      for (const id of ids) {
        const x = padX + pos[id]! * slotW;
        const h = maxH * (0.08 + 0.92 * (values[id]! / n)) * scrollScale + lift[id]!;
        const top = baseY - h;
        const accent = active?.has(id) ?? false;
        const front = accent ? COLORS.accentFront : COLORS.front;
        const side = accent ? COLORS.accentSide : COLORS.side;

        // face avant — métal brossé
        const g = ctx.createLinearGradient(x, 0, x + cw, 0);
        g.addColorStop(0, front[0]!);
        g.addColorStop(0.32, front[1]!);
        g.addColorStop(0.58, front[2]!);
        g.addColorStop(1, front[3]!);
        ctx.fillStyle = g;
        ctx.fillRect(x, top, cw, h);

        // face latérale
        const gs = ctx.createLinearGradient(0, top - dy, 0, baseY);
        gs.addColorStop(0, side[0]!);
        gs.addColorStop(1, side[1]!);
        ctx.fillStyle = gs;
        ctx.beginPath();
        ctx.moveTo(x + cw, top);
        ctx.lineTo(x + cw + dx, top - dy);
        ctx.lineTo(x + cw + dx, baseY - dy);
        ctx.lineTo(x + cw, baseY);
        ctx.closePath();
        ctx.fill();

        // face supérieure
        ctx.fillStyle = accent ? COLORS.accentTop : COLORS.top;
        ctx.beginPath();
        ctx.moveTo(x, top);
        ctx.lineTo(x + dx, top - dy);
        ctx.lineTo(x + cw + dx, top - dy);
        ctx.lineTo(x + cw, top);
        ctx.closePath();
        ctx.fill();
      }

      // ligne de base + graduations
      ctx.fillStyle = COLORS.base;
      ctx.fillRect(padX * 0.5, baseY, W - padX, 1);
      for (let i = 0; i <= n; i += 4) {
        ctx.fillRect(padX + i * slotW, baseY, 1, i % 8 === 0 ? 7 : 4);
      }
    };

    // ── boucle : ne tourne que lorsqu'il y a quelque chose à animer ──
    const needsFrame = () =>
      current !== null || queue.length > 0 || lift.some((v) => Math.abs(v) > 0.3);

    const step = (time: number) => {
      raf = 0;
      const dt = Math.min(48, time - (lastTime || time));
      lastTime = time;

      if (!current && queue.length) {
        const [i, j] = queue.shift()!;
        const a = order[i]!;
        const b = order[j]!;
        // durée adaptée pour que le tri complet dure ~3,5 s quel que soit n
        const budget = 3500 / Math.max(1, totalSwaps);
        const dur = Math.max(14, Math.min(160, budget * (0.7 + Math.abs(i - j) * 0.04)));
        current = { a, b, from: [i, j], t: 0, dur };
      }

      if (current) {
        current.t += dt / current.dur;
        const k = easeInOut(Math.min(1, current.t));
        const [i, j] = current.from;
        pos[current.a] = i + (j - i) * k;
        pos[current.b] = j + (i - j) * k;
        if (current.t >= 1) {
          [order[i], order[j]] = [order[j]!, order[i]!];
          pos[current.a] = j;
          pos[current.b] = i;
          current = null;
          swapCount++;
          if (queue.length === 0) {
            setStatus(`quicksort — ${labels.sorted} · ${swapCount} ${labels.swaps}`);
            dirty = false;
          } else if (swapCount % 3 === 0) {
            setStatus(`quicksort — ${labels.sorting} · ${swapCount}/${totalSwaps}`);
          }
        }
      }

      // soulèvement par le curseur (gaussienne), retour élastique
      if (n) {
        const { maxH } = geometry();
        for (let id = 0; id < n; id++) {
          const d = pointerSlot < 0 ? 99 : pos[id]! - pointerSlot;
          const targetLift = pointerSlot < 0 ? 0 : Math.exp(-(d * d) / 6) * maxH * 0.09;
          lift[id]! += (targetLift - lift[id]!) * Math.min(1, dt / 90);
        }
      }

      draw();
      if (visible && needsFrame()) raf = requestAnimationFrame(step);
    };

    const kick = () => {
      if (!raf && visible) {
        lastTime = 0;
        raf = requestAnimationFrame(step);
      }
    };

    // ── interactions ──
    const start = () => {
      if (started) return;
      started = true;
      planSort();
    };

    const shuffleAndSort = () => {
      started = true;
      values = shuffle(n);
      order = values.map((_, i) => i);
      pos = order.map((_, i) => i);
      current = null;
      planSort();
    };
    api.current = { shuffleAndSort };

    const slotFromEvent = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const { padX, slotW } = geometry();
      return (event.clientX - rect.left - padX) / slotW - 0.3;
    };

    const onPointerMove = (event: PointerEvent) => {
      if (reduced || !finePointer) return;
      pointerSlot = slotFromEvent(event);
      const speed = Math.abs(event.clientX - lastPointerX);
      lastPointerX = event.clientX;
      const now = performance.now();
      // un geste rapide introduit du désordre local : échanges entre voisins
      if (speed > 6 && now - lastDisorder > 70 && !current && queue.length === 0) {
        lastDisorder = now;
        const center = Math.round(pointerSlot);
        const i = Math.max(0, Math.min(n - 1, center + Math.round((Math.random() - 0.5) * 6)));
        const j = Math.max(0, Math.min(n - 1, i + (Math.random() < 0.5 ? -1 : 1) * (1 + Math.floor(Math.random() * 3))));
        if (i !== j) {
          queue.push([i, j]);
          totalSwaps = Math.max(totalSwaps, 24);
          dirty = true;
        }
      }
      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => {
        if (dirty && queue.length === 0 && !current) planSort();
      }, 650);
      kick();
    };

    const onPointerLeave = () => {
      pointerSlot = -1;
      kick();
    };

    const onClick = () => shuffleAndSort();
    const onEgg = () => shuffleAndSort();

    // défilement : les colonnes se tassent quand le héros sort de l'écran
    const onScroll = () => {
      if (variant !== "hero") return;
      const rect = wrap.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -rect.top / Math.max(1, rect.height * 1.2)));
      const next = 1 - p * 0.55;
      if (Math.abs(next - scrollScale) > 0.004) {
        scrollScale = next;
        if (!raf) draw();
      }
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
      if (visible) kick();
      else if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    });

    const ro = new ResizeObserver(resize);
    const onVisibility = () => {
      visible = document.visibilityState === "visible";
      if (visible) kick();
    };

    init(columnsFor(wrap.getBoundingClientRect().width), reduced);
    resize();
    io.observe(wrap);
    ro.observe(wrap);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerleave", onPointerLeave);
    canvas.addEventListener("click", onClick);
    window.addEventListener("fs:sort", onEgg);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    let startTimer = 0;
    if (reduced) setStatus(`quicksort — ${labels.sorted}`);
    else if (autoStart) {
      setStatus(`quicksort — ${labels.sorting}`);
      startTimer = window.setTimeout(start, 700);
    }

    return () => {
      window.clearTimeout(startTimer);
      window.clearTimeout(idleTimer);
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      canvas.removeEventListener("click", onClick);
      window.removeEventListener("fs:sort", onEgg);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [labels, variant, autoStart]);

  return (
    <div className={`sortfield sortfield--${variant}`}>
      <div ref={wrapRef} className="sortfield__stage">
        <canvas ref={canvasRef} className="sortfield__canvas" aria-hidden="true" />
      </div>
      <p className="sr-only">{labels.description}</p>
      <div className="sortfield__bar">
        <span ref={statusRef} className="sortfield__status" aria-hidden="true">
          quicksort
        </span>
        <button type="button" className="sortfield__shuffle" onClick={() => api.current?.shuffleAndSort()}>
          <span aria-hidden="true">↻</span> {labels.shuffle}
        </button>
      </div>
    </div>
  );
}
