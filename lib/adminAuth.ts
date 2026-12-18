import crypto from "node:crypto";

/**
 * Minimal single-user admin auth (server-only). Credentials come from
 * server-side env vars; the session is a stateless HMAC-signed cookie.
 *
 * This is basic protection suitable for a lightweight tracking control panel.
 * For stronger needs, use a real auth provider.
 */

const USERNAME = process.env.ADMIN_USERNAME ?? "";
const PASSWORD = process.env.ADMIN_PASSWORD ?? "";
const SECRET = process.env.ADMIN_SESSION_SECRET ?? "";

export const ADMIN_COOKIE = "admin_session";
export const SESSION_MAX_AGE = 60 * 60 * 24 * 7; // 7 days (seconds)

function sha256(value: string): Buffer {
  return crypto.createHash("sha256").update(value).digest();
}

/** Constant-time string comparison via fixed-length hashes. */
function safeEqual(a: string, b: string): boolean {
  return crypto.timingSafeEqual(sha256(a), sha256(b));
}

/** True only when username, password and session secret are all configured. */
export function adminConfigured(): boolean {
  return USERNAME.length > 0 && PASSWORD.length > 0 && SECRET.length > 0;
}

export function verifyCredentials(username: string, password: string): boolean {
  if (!adminConfigured()) return false;
  // Evaluate both comparisons to avoid short-circuit timing differences.
  const okUser = safeEqual(username, USERNAME);
  const okPass = safeEqual(password, PASSWORD);
  return okUser && okPass;
}

export function createSessionToken(): string {
  const payload = Buffer.from(
    JSON.stringify({ sub: "admin", iat: Date.now() }),
  ).toString("base64url");
  const sig = crypto
    .createHmac("sha256", SECRET)
    .update(payload)
    .digest("base64url");
  return `${payload}.${sig}`;
}

export function verifySessionToken(token: string | undefined): boolean {
  if (!token || !adminConfigured()) return false;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return false;

  const expected = crypto
    .createHmac("sha256", SECRET)
    .update(payload)
    .digest("base64url");
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return false;
  }

  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString()) as {
      iat?: number;
    };
    if (typeof data.iat !== "number") return false;
    return Date.now() - data.iat <= SESSION_MAX_AGE * 1000;
  } catch {
    return false;
  }
}
