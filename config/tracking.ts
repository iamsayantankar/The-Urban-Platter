/**
 * =============================================================================
 *  PER-HOST TRACKING RULES
 * =============================================================================
 *  Tracking values are chosen at request time based on the deployment host, so
 *  different domains get different Google tags (or none).
 *
 *  The FIRST rule whose `host` glob matches the request hostname wins. Any host
 *  that matches no rule — or matches a rule with an empty `tagId` — gets NO
 *  tracking at all.
 *
 *  These are PUBLIC Google tag / Ads IDs (they appear in page source), so they
 *  live here, not in secret env vars. Admin credentials stay in `.env`.
 *
 *  Only `*` is a wildcard in `host` (e.g. "*the-urban-platter.*").
 * =============================================================================
 */

export interface TrackingRule {
  /** Friendly label for this deployment, e.g. "Site 1". */
  label: string;
  /** Host glob matched (case-insensitively) against the request hostname. */
  host: string;
  /** Google tag ID (e.g. "GTM-XXXX"). Empty string = no tracking on this host. */
  tagId: string;
  /** Google Ads conversion ID (e.g. "AW-XXXX"). */
  conversionId: string;
  /** Google Ads conversion label. */
  conversionLabel: string;
}

export const trackingRules: TrackingRule[] = [
  {
    label: "Site 1",
    host: "*the-urban-platter.*",
    tagId: "GTM-56G7BJRF",
    conversionId: "AW-18640169886",
    conversionLabel: "sFu7CKa9pM8dEJ7XqbhF",
  },
  {
    label: "Site 2",
    host: "*the-urban-platter-2.*",
    // Real Google tag for https://the-urban-platter-2.netlify.app/
    tagId: "GTM-MHTSXNSM",
    // No Google Ads conversion (AW-.../label) was provided for Site 2 yet, so
    // the WhatsApp click fires no conversion event here — the GTM container
    // handles its own tracking. Fill these in when a real conversion exists.
    conversionId: "",
    conversionLabel: "",
  },
  {
    label: "Site 3",
    host: "*the-urban-platter-3.*",
    tagId: "",
    conversionId: "",
    conversionLabel: "",
  },
  // Any other host (previews, localhost, custom domains, ...) => no tracking.
];
