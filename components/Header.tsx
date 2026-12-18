import Link from "next/link";
import Image from "next/image";
import { UtensilsCrossed } from "lucide-react";
import { restaurant } from "@/config/restaurant";

/**
 * Minimal, clean header: logo mark + restaurant name (and tagline on wider
 * screens). Shows the configured logo image when provided, otherwise an icon.
 */
export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-black/5 bg-brand-surface/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-content items-center justify-between px-5 py-4 sm:px-8">
        <Link
          href="/"
          className="flex items-center gap-3"
          aria-label={`${restaurant.name} home`}
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-primary text-white">
            {restaurant.logo ? (
              <Image
                src={restaurant.logo}
                alt={`${restaurant.name} logo`}
                width={40}
                height={40}
                className="h-10 w-10 rounded-full object-cover"
                priority
              />
            ) : (
              <UtensilsCrossed className="h-5 w-5" aria-hidden="true" />
            )}
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-serif text-lg font-semibold text-brand-text">
              {restaurant.name}
            </span>
            <span className="hidden text-xs uppercase tracking-[0.18em] text-brand-muted sm:block">
              {restaurant.tagline}
            </span>
          </span>
        </Link>
      </div>
    </header>
  );
}
