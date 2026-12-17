/**
 * Validation du formulaire de contact — partagée entre le client et le serveur.
 * Le serveur ne fait jamais confiance au client : il revalide tout.
 */

export interface ContactInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type ContactField = keyof ContactInput;
export type ContactErrors = Partial<Record<ContactField, "required" | "invalid" | "tooLong">>;

export const LIMITS: Record<ContactField, { min: number; max: number }> = {
  name: { min: 2, max: 100 },
  email: { min: 5, max: 200 },
  subject: { min: 3, max: 150 },
  message: { min: 20, max: 5000 },
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function normalize(raw: Partial<Record<ContactField, unknown>>): ContactInput {
  const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
  return { name: str(raw.name), email: str(raw.email), subject: str(raw.subject), message: str(raw.message) };
}

export function validate(input: ContactInput): ContactErrors {
  const errors: ContactErrors = {};
  (Object.keys(LIMITS) as ContactField[]).forEach((field) => {
    const value = input[field];
    if (value.length > LIMITS[field].max) errors[field] = "tooLong";
    else if (value.length < LIMITS[field].min) errors[field] = value.length === 0 ? "required" : "invalid";
  });
  if (!errors.email && !EMAIL.test(input.email)) errors.email = "invalid";
  return errors;
}

/** Délai minimal (ms) entre l'affichage du formulaire et l'envoi — piège à robots. */
export const MIN_FILL_TIME = 3000;

export type ContactResult =
  | { ok: true }
  | { ok: false; reason: "validation"; errors: ContactErrors }
  | { ok: false; reason: "spam" | "rate_limited" | "unavailable" | "failed" };

/** Échappe le texte inséré dans l'e-mail HTML. */
export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}
