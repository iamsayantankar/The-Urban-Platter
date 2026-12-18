/**
 * =============================================================================
 *  ENVIRONMENT CONFIGURATION (centralized & validated)
 * =============================================================================
 *  Single source of truth for all environment-driven values. Only
 *  NEXT_PUBLIC_* variables are used, so nothing secret is exposed here.
 *
 *  IMPORTANT: Next.js inlines `process.env.NEXT_PUBLIC_*` at BUILD time.
 *  Changing these values in production requires a rebuild and redeploy.
 *
 *  Each variable below is referenced as a literal so Next.js can statically
 *  replace it — do not refactor these into dynamic `process.env[key]` lookups.
 * =============================================================================
 */

/** Strip everything that is not a digit (removes "+", spaces, dashes, etc.). */
function digitsOnly(raw: string | undefined): string {
  return (raw ?? "").replace(/[^0-9]/g, "");
}

/**
 * Valid WhatsApp number = international format, digits only, 8–15 digits,
 * not starting with 0 (country code first). Matches the E.164 range.
 */
function isValidWhatsAppNumber(num: string): boolean {
  return /^[1-9][0-9]{7,14}$/.test(num);
}

const whatsappNumber = digitsOnly(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER);

const whatsappMessage =
  (process.env.NEXT_PUBLIC_WHATSAPP_MESSAGE ?? "").trim() ||
  "Hello, I would like to know more about your restaurant.";

export const env = {
  /** Restaurant name (falls back to a temporary placeholder). */
  restaurantName:
    (process.env.NEXT_PUBLIC_RESTAURANT_NAME ?? "").trim() ||
    "The Urban Platter",

  /** Canonical site URL, used for SEO metadata. */
  siteUrl:
    (process.env.NEXT_PUBLIC_SITE_URL ?? "").trim() || "http://localhost:3000",

  whatsapp: {
    number: whatsappNumber,
    message: whatsappMessage,
    /** When false, the WhatsApp CTA must be disabled safely. */
    isValid: isValidWhatsAppNumber(whatsappNumber),
  },

  /** Popup shows only when the value is exactly "true"; otherwise disabled. */
  popupEnabled: process.env.NEXT_PUBLIC_POPUP_ENABLED === "true",
} as const;
