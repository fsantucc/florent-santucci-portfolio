"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => {};
/** Année du build côté serveur (page statique)… */
const buildYear = new Date().getFullYear();

/** … remplacée par l'année du visiteur dans le navigateur : pas de « © 2026 » figé en 2027. */
export function CurrentYear() {
  const year = useSyncExternalStore(
    noop,
    () => new Date().getFullYear(),
    () => buildYear,
  );
  return <>{year}</>;
}
