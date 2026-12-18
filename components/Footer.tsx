import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { restaurant } from "@/config/restaurant";
import { getPhone } from "@/lib/whatsapp";

/**
 * Footer: restaurant name, address & phone, dynamic-year copyright and links to
 * the two legal pages.
 */
export default function Footer() {
  const year = new Date().getFullYear();
  const phone = getPhone();
  const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    restaurant.contact.address,
  )}`;

  return (
    <footer className="border-t border-black/5 bg-brand-surface">
      <div className="mx-auto flex max-w-content flex-col items-center gap-5 px-5 py-10 text-center sm:px-8">
        <span className="font-serif text-lg font-semibold text-brand-text">
          {restaurant.name}
        </span>

        {/* Address & phone */}
        <div className="flex flex-col items-center gap-2 text-sm text-brand-muted">
          <a
            href={mapsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex max-w-md items-start justify-center gap-2 transition-colors hover:text-brand-primary"
          >
            <MapPin
              className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent"
              aria-hidden="true"
            />
            <span>{restaurant.contact.address}</span>
          </a>
          {phone ? (
            <a
              href={phone.telHref}
              className="flex items-center gap-2 transition-colors hover:text-brand-primary"
            >
              <Phone className="h-4 w-4 text-brand-accent" aria-hidden="true" />
              <span>{phone.display}</span>
            </a>
          ) : null}
        </div>

        <nav
          aria-label="Legal"
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm"
        >
          <Link
            href="/privacy-policy"
            className="text-brand-muted transition-colors hover:text-brand-primary"
          >
            Privacy Policy
          </Link>
          <Link
            href="/terms-and-conditions"
            className="text-brand-muted transition-colors hover:text-brand-primary"
          >
            Terms &amp; Conditions
          </Link>
        </nav>

        <p className="text-sm text-brand-muted">
          &copy; {year} {restaurant.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
