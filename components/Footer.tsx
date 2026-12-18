import Link from "next/link";
import { restaurant } from "@/config/restaurant";

/**
 * Footer: restaurant name, dynamic-year copyright and links to the two legal
 * pages.
 */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-black/5 bg-brand-surface">
      <div className="mx-auto flex max-w-content flex-col items-center gap-5 px-5 py-10 text-center sm:px-8">
        <span className="font-serif text-lg font-semibold text-brand-text">
          {restaurant.name}
        </span>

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
