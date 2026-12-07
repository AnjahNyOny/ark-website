import { createHash, createHmac, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { adminSessions, and, eq, getDb, gt, lt } from "@ark/db";

const SESSION_COOKIE_NAME = "ark_admin_session";
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 jours

// Protection anti-brute-force en mémoire par IP
const LOGIN_WINDOW_MS = 15 * 60 * 1000;
const MAX_LOGIN_ATTEMPTS = 8;
const attemptsByIp = new Map<string, { count: number; resetAt: number }>();

function getSessionSecret(): string {
  return (
    process.env.ADMIN_SESSION_SECRET ||
    process.env.ADMIN_PASSWORD_HASH ||
    process.env.ADMIN_PASSWORD ||
    "ark-dev-fallback-secret"
  );
}

function hashSessionToken(token: string): string {
  return createHmac("sha256", getSessionSecret()).update(token).digest("hex");
}

function constantTimeEquals(a: string, b: string): boolean {
  const hashA = createHash("sha256").update(a).digest();
  const hashB = createHash("sha256").update(b).digest();
  return timingSafeEqual(hashA, hashB);
}

export function isAdminConfigured(): boolean {
  return Boolean(process.env.ADMIN_PASSWORD_HASH || process.env.ADMIN_PASSWORD);
}

export function getExpectedAdminEmail(): string {
  return (process.env.ADMIN_EMAIL || "contact@4rk.app").trim().toLowerCase();
}

export function verifyPassword(password: string): boolean {
  const hashEnv = process.env.ADMIN_PASSWORD_HASH?.trim();
  if (hashEnv && hashEnv.startsWith("scrypt:")) {
    const parts = hashEnv.split(":");
    const salt = parts[1];
    const expectedHex = parts[2];
    if (!salt || !expectedHex) return false;
    try {
      const derived = scryptSync(password, salt, 64);
      const expected = Buffer.from(expectedHex, "hex");
      if (derived.length !== expected.length) return false;
      return timingSafeEqual(derived, expected);
    } catch {
      return false;
    }
  }

  const plainEnv = process.env.ADMIN_PASSWORD?.trim();
  if (plainEnv) {
    return constantTimeEquals(password, plainEnv);
  }

  return false;
}

export function verifyAdminCredentials(email: string, password: string): boolean {
  if (!isAdminConfigured()) return false;
  const expectedEmail = getExpectedAdminEmail();
  const emailOk = constantTimeEquals(email.trim().toLowerCase(), expectedEmail);
  const passwordOk = verifyPassword(password);
  return emailOk && passwordOk;
}

async function getClientIp(): Promise<string> {
  const hdrs = await headers();
  const forwarded = hdrs.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return hdrs.get("x-real-ip")?.trim() || "local";
}

export async function checkLoginRateLimit(): Promise<{ allowed: boolean; retryAfterSec?: number }> {
  const ip = await getClientIp();
  const now = Date.now();
  const entry = attemptsByIp.get(ip);
  if (!entry || entry.resetAt <= now) {
    return { allowed: true };
  }
  if (entry.count >= MAX_LOGIN_ATTEMPTS) {
    return { allowed: false, retryAfterSec: Math.ceil((entry.resetAt - now) / 1000) };
  }
  return { allowed: true };
}

export async function recordFailedLoginAttempt(): Promise<void> {
  const ip = await getClientIp();
  const now = Date.now();
  const entry = attemptsByIp.get(ip);
  if (!entry || entry.resetAt <= now) {
    attemptsByIp.set(ip, { count: 1, resetAt: now + LOGIN_WINDOW_MS });
  } else {
    entry.count += 1;
  }
  // Petit délai constant pour ralentir le brute-force
  await new Promise((resolve) => setTimeout(resolve, 250));
}

export async function clearFailedLoginAttempts(): Promise<void> {
  const ip = await getClientIp();
  attemptsByIp.delete(ip);
}

export async function createAdminSession(email: string): Promise<void> {
  const db = getDb();
  if (!db) {
    throw new Error("DATABASE_URL manquant — impossible de créer une session admin.");
  }

  // Nettoie les sessions expirées au passage
  await db.delete(adminSessions).where(lt(adminSessions.expiresAt, new Date()));

  const rawToken = randomBytes(32).toString("hex");
  const tokenHash = hashSessionToken(rawToken);
  const expiresAt = new Date(Date.now() + SESSION_TTL_MS);

  await db.insert(adminSessions).values({
    tokenHash,
    email: email.trim().toLowerCase(),
    expiresAt,
  });

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, rawToken, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires: expiresAt,
  });
}

export interface AdminUserSession {
  id: string;
  email: string;
  expiresAt: Date;
}

export async function getAdminSession(): Promise<AdminUserSession | null> {
  const db = getDb();
  if (!db) return null;

  const cookieStore = await cookies();
  const rawToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!rawToken) return null;

  const tokenHash = hashSessionToken(rawToken);
  try {
    const rows = await db
      .select()
      .from(adminSessions)
      .where(and(eq(adminSessions.tokenHash, tokenHash), gt(adminSessions.expiresAt, new Date())))
      .limit(1);

    const session = rows[0];
    if (!session) return null;
    return { id: session.id, email: session.email, expiresAt: session.expiresAt };
  } catch {
    return null;
  }
}

/** Utilisé dans les Server Components (/admin) : redirige vers /admin/login si non connecté. */
export async function requireAdminPage(): Promise<AdminUserSession> {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }
  return session;
}

/** Utilisé dans les Server Actions / API : lève une erreur si non authentifié. */
export async function requireAdminAction(): Promise<AdminUserSession> {
  const session = await getAdminSession();
  if (!session) {
    throw new Error("Non autorisé — veuillez vous reconnecter.");
  }
  return session;
}

export async function destroyAdminSession(): Promise<void> {
  const db = getDb();
  const cookieStore = await cookies();
  const rawToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;

  if (db && rawToken) {
    const tokenHash = hashSessionToken(rawToken);
    try {
      await db.delete(adminSessions).where(eq(adminSessions.tokenHash, tokenHash));
    } catch {
      /* nettoyage silencieux */
    }
  }

  cookieStore.set(SESSION_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires: new Date(0),
  });
}
