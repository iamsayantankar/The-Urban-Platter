import { env } from "./env";

/**
 * Builds a WhatsApp click-to-chat URL (https://wa.me/...) from the centralized
 * env config, with the prefilled message properly URL-encoded.
 *
 * Returns `null` when the number is missing or invalid so callers can safely
 * disable the WhatsApp CTA instead of linking to a broken URL.
 */
export function getWhatsAppUrl(message?: string): string | null {
  if (!env.whatsapp.isValid) return null;
  const text = encodeURIComponent(message ?? env.whatsapp.message);
  return `https://wa.me/${env.whatsapp.number}?text=${text}`;
}

/** Whether the WhatsApp CTA should be active. */
export const isWhatsAppEnabled = env.whatsapp.isValid;
