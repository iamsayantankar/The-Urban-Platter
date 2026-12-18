"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { restaurant } from "@/config/restaurant";
import { env } from "@/lib/env";
import WhatsAppButton from "./WhatsAppButton";

/**
 * Welcome popup.
 * - Visibility is controlled ONLY by React state (no cookies / localStorage /
 *   sessionStorage), so closing hides it for this page instance only and a
 *   refresh or new tab shows it again.
 * - Enabled via NEXT_PUBLIC_POPUP_ENABLED; disabled by default if unset/invalid.
 * - Shown after the first client render to avoid any hydration mismatch.
 * - Locks background scrolling while open; closes on X, backdrop click or Esc.
 * - Only rendered on the landing page, so it never appears on the legal pages.
 */
export default function WelcomePopup() {
  const [open, setOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Show immediately after client-side render, only when enabled via env.
  useEffect(() => {
    if (env.popupEnabled) setOpen(true);
  }, []);

  // Lock background scroll + wire up Esc / focus while the popup is open.
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  if (!open) return null;

  const { popup } = restaurant;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-popup-title"
      aria-describedby="welcome-popup-message"
    >
      {/* Dark backdrop (click to close) */}
      <button
        type="button"
        aria-label="Close welcome message"
        onClick={() => setOpen(false)}
        className="absolute inset-0 h-full w-full cursor-default bg-black/50"
        tabIndex={-1}
      />

      {/* Dialog card */}
      <div className="relative w-full max-w-md overflow-hidden rounded-2xl bg-brand-surface shadow-xl">
        <button
          ref={closeButtonRef}
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close"
          className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-brand-surface/90 text-brand-text shadow ring-1 ring-black/5 transition-colors hover:bg-brand-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        {popup.image ? (
          <div className="relative h-40 w-full">
            <Image
              src={popup.image}
              alt=""
              fill
              sizes="(max-width: 448px) 100vw, 448px"
              className="object-cover"
            />
          </div>
        ) : null}

        <div className="p-7 sm:p-8">
          <h2
            id="welcome-popup-title"
            className="pr-8 font-serif text-2xl font-semibold text-brand-text"
          >
            {popup.title}
          </h2>
          <p
            id="welcome-popup-message"
            className="mt-3 text-base leading-relaxed text-brand-muted"
          >
            {popup.message}
          </p>

          <div className="mt-6 flex flex-col items-center gap-3">
            <WhatsAppButton label={popup.ctaLabel} className="w-full" />
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-sm font-medium text-brand-muted transition-colors hover:text-brand-text"
            >
              No thanks, keep browsing
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
