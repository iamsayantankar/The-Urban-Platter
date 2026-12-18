/**
 * Host-based tracking resolution. The deployment host decides which Google tag
 * (if any) is used — see config/tracking.ts for the rules. Resolution is pure
 * and runs on both server (request host) and client (window.location.hostname).
 */
import { trackingRules, type TrackingRule } from "@/config/tracking";

export interface ResolvedTracking {
  tagId: string;
  conversionId: string;
  conversionLabel: string;
}

const EMPTY: ResolvedTracking = {
  tagId: "",
  conversionId: "",
  conversionLabel: "",
};

/** Convert a simple glob (only `*` wildcard) into an anchored RegExp. */
function globToRegExp(glob: string): RegExp {
  const escaped = glob
    .toLowerCase()
    .replace(/[.+^${}()|[\]\\]/g, "\\$&")
    .replace(/\*/g, ".*");
  return new RegExp(`^${escaped}$`);
}

function matches(rule: TrackingRule, hostname: string): boolean {
  return globToRegExp(rule.host).test(hostname);
}

/**
 * Resolve the tracking config for a host. Returns empty values when no rule
 * matches (or the matching rule has no tag id), i.e. tracking is off.
 */
export function resolveTracking(host: string | null | undefined): ResolvedTracking {
  if (!host) return EMPTY;
  const hostname = host.split(":")[0].toLowerCase();
  const rule = trackingRules.find((r) => matches(r, hostname));
  if (!rule) return EMPTY;
  return {
    tagId: rule.tagId.trim(),
    conversionId: rule.conversionId.trim(),
    conversionLabel: rule.conversionLabel.trim(),
  };
}

/** True when the given host should load/report tracking. */
export function isTrackingActive(host: string | null | undefined): boolean {
  return resolveTracking(host).tagId.length > 0;
}

/** `AW-XXXX/label` for gtag conversion events on this host, or null. */
export function conversionSendToFor(host: string | null | undefined): string | null {
  const t = resolveTracking(host);
  if (!t.tagId || !t.conversionId || !t.conversionLabel) return null;
  return `${t.conversionId}/${t.conversionLabel}`;
}
