/**
 * =============================================================================
 *  CENTRAL RESTAURANT CONFIGURATION
 * =============================================================================
 *  Non-secret, design/content configuration for the site. Values that must be
 *  changeable per environment (restaurant name, site URL, WhatsApp number and
 *  message, popup on/off) live in `.env` and are read via `lib/env.ts`.
 *
 *  Everything else — tagline, copy, images and brand colors — lives here so a
 *  single edit flows across the whole site.
 *
 *  NOTE: Branding and popup copy below are TEMPORARY placeholders. Replace them
 *  with the real content once it is provided.
 * =============================================================================
 */

import { env } from "@/lib/env";

export interface BrandColors {
  primary: string;
  accent: string;
  background: string;
  surface: string;
  text: string;
  muted: string;
}

export const restaurant = {
  /** Environment-driven identity. */
  name: env.restaurantName,
  siteUrl: env.siteUrl,

  /** Short tagline shown under/next to the name. */
  tagline: "Modern Kitchen & Bar",

  /** Logo image path under /public (e.g. "/logo/logo.svg"). Empty => icon mark. */
  logo: "",

  hero: {
    welcomeHeading: "A warm welcome to your table.",
    description:
      "Seasonal plates, slow mornings and candle-lit evenings. We bring honest ingredients and quiet, considered hospitality to every visit.",
  },

  whatsapp: {
    /** Button label (number & message come from .env via lib/whatsapp). */
    buttonLabel: "Message us on WhatsApp",
  },

  /**
   * Location shown in the footer.
   * (The phone number comes from NEXT_PUBLIC_WHATSAPP_NUMBER — see lib/whatsapp.)
   */
  contact: {
    address:
      "D.N. Nagar, J.P. Road, 4 Bungalows, Andheri West, Mumbai 400053",
  },

  /** Welcome popup content (shown once per page load when enabled in .env). */
  popup: {
    title: `Welcome to ${env.restaurantName}`,
    // TODO: Replace with the exact welcome message once it is provided.
    message:
      "We're delighted to have you. Reservations are recommended — message us on WhatsApp any time and we'll take care of the rest.",
    ctaLabel: "Message us on WhatsApp",
    /** Optional image shown at the top of the popup ("" to hide). */
    image: "/images/ambiance.jpg",
  },

  images: {
    hero: "/images/hero.jpg",
    ambiance: "/images/ambiance.jpg",
  },

  /** Brand colors — applied site-wide via CSS variables (see app/layout.tsx). */
  colors: {
    primary: "#1f3d2f", // deep forest green
    accent: "#c9a24b", // warm gold
    background: "#faf7f2", // soft warm ivory
    surface: "#ffffff",
    text: "#232320",
    muted: "#6b6b63",
  } as BrandColors,
} as const;
