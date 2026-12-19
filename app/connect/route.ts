/**
 * =============================================================================
 *  WHATSAPP REDIRECT ("connect") ROUTE  —  GET /connect
 * =============================================================================
 *  The WhatsApp CTA does NOT link straight to wa.me. Instead it points at this
 *  internal URL, which runs on the server and then 302-redirects the visitor to
 *  the real WhatsApp click-to-chat link (built from the env config).
 *
 *  Why go through here?
 *    - A single server-side place controls the WhatsApp destination.
 *    - The click passes through our own domain, so it can be logged / tracked
 *      server-side before the hand-off to WhatsApp (see the console.log below —
 *      swap it for your analytics/Measurement-Protocol call when needed).
 *    - The wa.me number/text can change via env without touching the markup.
 *
 *  An optional ?text= query param overrides the prefilled message.
 *  If WhatsApp is not configured, we send the visitor back to the homepage
 *  instead of a broken link.
 * =============================================================================
 */
import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { isTrackingActive } from "@/lib/tracking";

// Never cache the redirect — always resolve freshly per request.
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const message = searchParams.get("text") ?? undefined;

  const target = getWhatsAppUrl(message);

  // Resolve the request host so the hop can be attributed per deployment.
  const host = (await headers()).get("host");

  if (!target) {
    // WhatsApp isn't configured on this deployment — fail safe to home.
    return NextResponse.redirect(new URL("/", request.url), 302);
  }

  // Server-side touch-point: this is where the click is recorded before the
  // redirect. Keep it light — a full page navigation follows immediately.
  console.log(
    `[connect] whatsapp redirect host=${host ?? "unknown"} tracking=${isTrackingActive(host)}`,
  );

  return NextResponse.redirect(target, 302);
}
