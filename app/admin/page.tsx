import type { Metadata } from "next";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { CheckCircle2, XCircle, LogOut, ShieldCheck } from "lucide-react";
import {
  ADMIN_COOKIE,
  SESSION_MAX_AGE,
  adminConfigured,
  createSessionToken,
  verifyCredentials,
  verifySessionToken,
} from "@/lib/adminAuth";
import { resolveTracking, conversionSendToFor } from "@/lib/tracking";
import { trackingRules } from "@/config/tracking";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

// --- Server Actions ---------------------------------------------------------

async function login(formData: FormData) {
  "use server";
  const username = String(formData.get("username") ?? "");
  const password = String(formData.get("password") ?? "");

  if (verifyCredentials(username, password)) {
    const store = await cookies();
    store.set(ADMIN_COOKIE, createSessionToken(), {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: SESSION_MAX_AGE,
    });
    redirect("/admin");
  }
  redirect("/admin?error=1");
}

async function logout() {
  "use server";
  const store = await cookies();
  store.delete(ADMIN_COOKIE);
  redirect("/admin");
}

// --- Page -------------------------------------------------------------------

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const sp = await searchParams;
  const store = await cookies();
  const authed = verifySessionToken(store.get(ADMIN_COOKIE)?.value);

  if (!authed) {
    return <LoginView error={sp?.error === "1"} configured={adminConfigured()} />;
  }

  const headerList = await headers();
  const host = headerList.get("x-forwarded-host") ?? headerList.get("host");
  return <Dashboard host={host} logout={logout} />;
}

// --- Views ------------------------------------------------------------------

function LoginView({
  error,
  configured,
}: {
  error: boolean;
  configured: boolean;
}) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-brand-background px-5">
      <div className="w-full max-w-sm rounded-2xl bg-brand-surface p-7 shadow-xl sm:p-8">
        <div className="mb-6 flex items-center gap-2">
          <ShieldCheck className="h-6 w-6 text-brand-primary" aria-hidden="true" />
          <h1 className="font-serif text-2xl font-semibold text-brand-text">
            Admin
          </h1>
        </div>

        {!configured ? (
          <p className="rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900">
            Admin login is not configured. Set <code>ADMIN_USERNAME</code>,{" "}
            <code>ADMIN_PASSWORD</code> and <code>ADMIN_SESSION_SECRET</code> in
            your environment.
          </p>
        ) : (
          <form action={login} className="space-y-4">
            {error ? (
              <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
                Invalid username or password.
              </p>
            ) : null}
            <label className="block text-sm font-medium text-brand-text">
              Username
              <input
                name="username"
                type="text"
                autoComplete="username"
                required
                className="mt-1 w-full rounded-lg border border-black/10 bg-white px-3 py-2 text-brand-text outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-accent"
              />
            </label>
            <label className="block text-sm font-medium text-brand-text">
              Password
              <input
                name="password"
                type="password"
                autoComplete="current-password"
                required
                className="mt-1 w-full rounded-lg border border-black/10 bg-white px-3 py-2 text-brand-text outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-accent"
              />
            </label>
            <button
              type="submit"
              className="w-full rounded-full bg-brand-primary px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-brand-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand-accent"
            >
              Sign in
            </button>
          </form>
        )}
      </div>
    </main>
  );
}

function Dashboard({
  host,
  logout,
}: {
  host: string | null;
  logout: () => Promise<void>;
}) {
  const resolved = resolveTracking(host);
  const active = resolved.tagId.length > 0;
  const sendTo = conversionSendToFor(host);
  const hostname = (host ?? "unknown").split(":")[0];

  return (
    <main className="min-h-screen bg-brand-background px-5 py-10 sm:px-8">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8 flex items-center justify-between">
          <h1 className="font-serif text-3xl font-semibold text-brand-text">
            Tracking Admin
          </h1>
          <form action={logout}>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-brand-primary ring-1 ring-brand-primary/15 transition-colors hover:bg-brand-surface"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              Sign out
            </button>
          </form>
        </div>

        {/* Current host resolution */}
        <section className="rounded-2xl bg-brand-surface p-6 shadow-sm">
          <div className="mb-2 flex items-center gap-2">
            {active ? (
              <CheckCircle2 className="h-5 w-5 text-green-600" aria-hidden="true" />
            ) : (
              <XCircle className="h-5 w-5 text-red-500" aria-hidden="true" />
            )}
            <h2 className="font-serif text-xl font-semibold text-brand-text">
              {active ? "Tracking active on this host" : "No tracking on this host"}
            </h2>
          </div>
          <p className="text-sm text-brand-muted">
            Tracking is chosen server-side from the request URL. This page is being
            served from <code className="break-all">{hostname}</code>.
          </p>
          {active ? (
            <dl className="mt-4 space-y-1 text-sm">
              <Row label="Google tag ID" value={resolved.tagId} />
              <Row label="Conversion ID" value={resolved.conversionId || "—"} />
              <Row label="Conversion label" value={resolved.conversionLabel || "—"} />
              <Row label="Conversion send_to" value={sendTo || "—"} />
            </dl>
          ) : null}
        </section>

        {/* Rules table */}
        <section className="mt-6 rounded-2xl bg-brand-surface p-6 shadow-sm">
          <h2 className="font-serif text-xl font-semibold text-brand-text">
            Per-host rules
          </h2>
          <p className="mt-2 text-sm text-brand-muted">
            The first rule whose host pattern matches the URL wins. To add or
            change tags, edit <code>config/tracking.ts</code> and redeploy. Any
            host that matches no rule gets no tracking.
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-black/10 text-brand-muted">
                  <th className="py-2 pr-4 font-medium">Site</th>
                  <th className="py-2 pr-4 font-medium">Host pattern</th>
                  <th className="py-2 pr-4 font-medium">Tag ID</th>
                  <th className="py-2 pr-4 font-medium">Conversion ID</th>
                  <th className="py-2 font-medium">Label</th>
                </tr>
              </thead>
              <tbody>
                {trackingRules.map((rule) => (
                  <tr key={rule.host} className="border-b border-black/5 last:border-0">
                    <td className="py-2 pr-4 font-medium text-brand-text">
                      {rule.label}
                    </td>
                    <td className="py-2 pr-4">
                      <code className="break-all">{rule.host}</code>
                    </td>
                    <td className="py-2 pr-4">
                      <code>{rule.tagId || "—"}</code>
                    </td>
                    <td className="py-2 pr-4">
                      <code>{rule.conversionId || "—"}</code>
                    </td>
                    <td className="py-2">
                      <code>{rule.conversionLabel || "—"}</code>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-black/5 py-2 last:border-0">
      <dt className="text-brand-muted">{label}</dt>
      <dd className="text-right font-medium text-brand-text">
        <code className="break-all">{value}</code>
      </dd>
    </div>
  );
}
