import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { restaurant } from "@/config/restaurant";
import Analytics from "@/components/Analytics";
import "./globals.css";

// Self-hosted at build time (no runtime third-party requests) for fast loads.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(restaurant.siteUrl),
  title: {
    default: `${restaurant.name} — ${restaurant.tagline}`,
    template: `%s — ${restaurant.name}`,
  },
  description: restaurant.hero.description,
  openGraph: {
    title: `${restaurant.name} — ${restaurant.tagline}`,
    description: restaurant.hero.description,
    url: restaurant.siteUrl,
    siteName: restaurant.name,
    type: "website",
    images: [{ url: restaurant.images.ambiance }],
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
};

// Brand colors flow from the central config into CSS variables.
const brandColorVars = `:root{
  --brand-primary:${restaurant.colors.primary};
  --brand-accent:${restaurant.colors.accent};
  --brand-background:${restaurant.colors.background};
  --brand-surface:${restaurant.colors.surface};
  --brand-text:${restaurant.colors.text};
  --brand-muted:${restaurant.colors.muted};
}`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <meta name="theme-color" content={restaurant.colors.primary} />
        <style dangerouslySetInnerHTML={{ __html: brandColorVars }} />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
