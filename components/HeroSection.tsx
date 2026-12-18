import Image from "next/image";
import { restaurant } from "@/config/restaurant";
import WhatsAppButton from "./WhatsAppButton";

/**
 * Main hero: full-bleed local background image with a readable overlay, the
 * restaurant name, welcome heading, a short description and the single primary
 * WhatsApp call-to-action.
 */
export default function HeroSection() {
  return (
    <section className="relative isolate flex min-h-[86vh] items-center overflow-hidden">
      {/* Background image (stored locally, optimized by next/image) */}
      <Image
        src={restaurant.images.hero}
        alt={`${restaurant.name} dining room`}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      {/* Readability overlay */}
      <div className="absolute inset-0 bg-black/55" aria-hidden="true" />

      <div className="relative z-10 mx-auto w-full max-w-content px-5 py-20 sm:px-8">
        <div className="max-w-2xl">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-brand-accent">
            {restaurant.tagline}
          </p>
          <h1 className="font-serif text-4xl font-semibold leading-tight text-white sm:text-5xl md:text-6xl">
            {restaurant.name}
          </h1>
          <p className="mt-5 text-xl font-light text-white/90 sm:text-2xl">
            {restaurant.hero.welcomeHeading}
          </p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
            {restaurant.hero.description}
          </p>
          <div className="mt-9">
            <WhatsAppButton />
          </div>
        </div>
      </div>
    </section>
  );
}
