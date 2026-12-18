import Link from "next/link";
import { ArrowLeft, AlertTriangle } from "lucide-react";
import Header from "./Header";
import Footer from "./Footer";

interface LegalPageProps {
  title: string;
  /** Human-readable last-updated label, e.g. "December 2026". */
  lastUpdated: string;
  children: React.ReactNode;
}

/**
 * Shared, mobile-friendly shell for the legal pages. Reuses the site Header and
 * Footer for consistent branding, and provides the Back to Home button plus a
 * prominent "needs review before publication" notice.
 */
export default function LegalPage({ title, lastUpdated, children }: LegalPageProps) {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-3xl px-5 py-10 sm:px-8 sm:py-14">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-brand-primary ring-1 ring-brand-primary/15 transition-colors hover:bg-brand-surface"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Home
        </Link>

        <header className="mt-8">
          <h1 className="font-serif text-3xl font-semibold text-brand-text sm:text-4xl">
            {title}
          </h1>
          <p className="mt-2 text-sm text-brand-muted">Last updated: {lastUpdated}</p>
        </header>

        {/* Review notice — remove once reviewed and approved for publication. */}
        <div
          role="note"
          className="mt-6 flex items-start gap-3 rounded-xl border border-brand-accent/40 bg-brand-accent/10 p-4 text-sm text-brand-text"
        >
          <AlertTriangle
            className="mt-0.5 h-5 w-5 shrink-0 text-brand-accent"
            aria-hidden="true"
          />
          <p>
            <strong>Placeholder content.</strong> This page contains editable
            template text only. It must be reviewed and approved by the business
            (and ideally a legal professional) before publication.
          </p>
        </div>

        <article className="legal-content mt-8 space-y-6 text-[0.975rem] leading-relaxed text-brand-text">
          {children}
        </article>

        <div className="mt-12 border-t border-black/5 pt-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-brand-primary hover:underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Home
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
