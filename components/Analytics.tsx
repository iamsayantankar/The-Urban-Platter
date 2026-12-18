import { headers } from "next/headers";
import Script from "next/script";
import { resolveTracking } from "@/lib/tracking";

/**
 * Injects the Google tag (gtag.js) server-side, choosing the tag based on the
 * request host (see config/tracking.ts). Rendered from the root layout, so the
 * tags are emitted in the server HTML. Renders nothing on hosts with no tag, so
 * gtag never loads there and no conversion can fire.
 */
export default async function Analytics() {
  const headerList = await headers();
  const host = headerList.get("x-forwarded-host") ?? headerList.get("host");
  const { tagId, conversionId } = resolveTracking(host);

  if (!tagId) return null;

  const configIds = [tagId];
  if (conversionId) configIds.push(conversionId);

  const initScript = [
    "window.dataLayer = window.dataLayer || [];",
    "function gtag(){dataLayer.push(arguments);}",
    "gtag('js', new Date());",
    ...configIds.map((id) => `gtag('config', '${id}');`),
  ].join("\n");

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${tagId}`}
        strategy="afterInteractive"
      />
      <Script
        id="gtag-init"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: initScript }}
      />
    </>
  );
}
