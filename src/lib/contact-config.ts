/**
 * Côté serveur uniquement (lu au build sur Vercel).
 * Le formulaire de contact n'est affiché que si les trois variables Resend sont
 * présentes : sans elles, un visiteur écrirait son message pour rien.
 * La page Contact montre alors seulement l'adresse e-mail.
 */
export function isContactFormEnabled(): boolean {
  return Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL && process.env.CONTACT_FROM_EMAIL);
}
