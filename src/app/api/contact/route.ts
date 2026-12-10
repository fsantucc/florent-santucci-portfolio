import { NextResponse } from "next/server";
import { escapeHtml, MIN_FILL_TIME, normalize, validate, type ContactResult } from "@/lib/contact";

/**
 * POST /api/contact — envoi réel via l'API Resend (https://resend.com/docs).
 * Variables requises : RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL.
 * Sans configuration, la route répond 503 : le client affiche alors l'e-mail direct.
 * Aucun succès n'est jamais simulé.
 */

export const runtime = "nodejs";

// Limitation de débit simple, en mémoire (par instance). Suffisant pour un
// portfolio ; pour une protection stricte, utiliser un stockage partagé (ex. Upstash).
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

function reply(result: ContactResult, status: number) {
  return NextResponse.json(result, { status });
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return reply({ ok: false, reason: "failed" }, 400);
  }

  // 1. Pièges à robots : champ caché rempli, ou formulaire envoyé trop vite
  const startedAt = Number(body.startedAt);
  if (typeof body.website === "string" && body.website.length > 0) {
    return reply({ ok: false, reason: "spam" }, 422);
  }
  if (!Number.isFinite(startedAt) || Date.now() - startedAt < MIN_FILL_TIME) {
    return reply({ ok: false, reason: "spam" }, 422);
  }

  // 2. Limitation de débit
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (rateLimited(ip)) return reply({ ok: false, reason: "rate_limited" }, 429);

  // 3. Validation serveur
  const input = normalize(body);
  const errors = validate(input);
  if (Object.keys(errors).length > 0) return reply({ ok: false, reason: "validation", errors }, 400);

  // 4. Configuration
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    console.warn("[contact] Envoi impossible : RESEND_API_KEY, CONTACT_TO_EMAIL ou CONTACT_FROM_EMAIL manquant.");
    return reply({ ok: false, reason: "unavailable" }, 503);
  }

  // 5. Envoi réel
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: input.email,
        subject: `[Portfolio] ${input.subject}`,
        text: `De : ${input.name} <${input.email}>\n\n${input.message}`,
        html: `<p><strong>De :</strong> ${escapeHtml(input.name)} &lt;${escapeHtml(input.email)}&gt;</p><p style="white-space:pre-wrap">${escapeHtml(input.message)}</p>`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      console.error("[contact] Resend a répondu", response.status, await response.text().catch(() => ""));
      return reply({ ok: false, reason: "failed" }, 502);
    }
    return reply({ ok: true }, 200);
  } catch (error) {
    console.error("[contact] Erreur réseau", error);
    return reply({ ok: false, reason: "failed" }, 502);
  }
}
