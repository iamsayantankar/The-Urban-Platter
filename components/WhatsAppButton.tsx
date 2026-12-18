"use client";

import { restaurant } from "@/config/restaurant";
import { getWhatsAppUrl, isWhatsAppEnabled } from "@/lib/whatsapp";
import { conversionSendToFor } from "@/lib/tracking";
import WhatsAppIcon from "./WhatsAppIcon";

interface WhatsAppButtonProps {
  /** Override the default label from config. */
  label?: string;
  /** Override the prefilled message (defaults to the env message). */
  message?: string;
  /** "solid" = filled brand button, "light" = light surface button. */
  variant?: "solid" | "light";
  className?: string;
}

const base =
  "inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-base font-semibold tracking-wide transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand-accent";

/**
 * Primary call-to-action: opens a WhatsApp chat with the restaurant using the
 * number and message from the central environment config. Tapping it also fires
 * the Google Ads conversion event (when tracking is configured).
 *
 * If the WhatsApp number is missing or invalid, the CTA is rendered as a
 * safely-disabled button instead of a broken link.
 */
export default function WhatsAppButton({
  label,
  message,
  variant = "solid",
  className = "",
}: WhatsAppButtonProps) {
  const href = getWhatsAppUrl(message);
  const text = label ?? restaurant.whatsapp.buttonLabel;

  const styles =
    variant === "solid"
      ? "bg-brand-primary text-white hover:bg-brand-primary/90"
      : "bg-white text-brand-primary ring-1 ring-brand-primary/15 hover:bg-brand-background";

  function trackConversion() {
    if (typeof window === "undefined") return;
    const sendTo = conversionSendToFor(window.location.hostname);
    if (sendTo && typeof window.gtag === "function") {
      window.gtag("event", "conversion", { send_to: sendTo });
    }
  }

  if (!href || !isWhatsAppEnabled) {
    return (
      <button
        type="button"
        disabled
        aria-disabled="true"
        title="WhatsApp contact is not configured yet."
        className={`${base} cursor-not-allowed bg-brand-primary text-white opacity-60 ${className}`}
      >
        <WhatsAppIcon className="h-5 w-5" />
        <span>{text}</span>
      </button>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={text}
      onClick={trackConversion}
      className={`${base} ${styles} ${className}`}
    >
      <WhatsAppIcon className="h-5 w-5" />
      <span>{text}</span>
    </a>
  );
}
