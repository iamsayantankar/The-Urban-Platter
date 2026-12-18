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

/**
 * Phone info derived from the SAME env number (NEXT_PUBLIC_WHATSAPP_NUMBER),
 * for the footer "call us" link. Returns null when the number is invalid.
 */
export function getPhone(): { display: string; telHref: string } | null {
  const num = env.whatsapp.number;
  if (!env.whatsapp.isValid) return null;
  // Pretty-print Indian mobiles (+91 XXXXX XXXXX); otherwise show +<number>.
  const display =
    num.length === 12 && num.startsWith("91")
      ? `+91 ${num.slice(2, 7)} ${num.slice(7)}`
      : `+${num}`;
  return { display, telHref: `tel:+${num}` };
}
