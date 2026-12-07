"use server";

import { redirect } from "next/navigation";
import {
  checkLoginRateLimit,
  clearFailedLoginAttempts,
  createAdminSession,
  isAdminConfigured,
  recordFailedLoginAttempt,
  verifyAdminCredentials,
} from "@/lib/admin-auth";

export interface LoginState {
  error?: string;
}

export async function loginAction(_prev: LoginState, formData: FormData): Promise<LoginState> {
  if (!isAdminConfigured()) {
    return {
      error:
        "Accès admin non configuré. Définissez ADMIN_EMAIL et ADMIN_PASSWORD_HASH (via pnpm admin:hash) dans .env.",
    };
  }

  const limit = await checkLoginRateLimit();
  if (!limit.allowed) {
    return {
      error: `Trop de tentatives. Réessayez dans ${Math.ceil((limit.retryAfterSec ?? 60) / 60)} min.`,
    };
  }

  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { error: "Identifiant et mot de passe requis." };
  }

  if (!verifyAdminCredentials(email, password)) {
    await recordFailedLoginAttempt();
    return { error: "Identifiants invalides." };
  }

  await clearFailedLoginAttempts();
  try {
    await createAdminSession(email);
  } catch (err) {
    return {
      error: err instanceof Error ? err.message : "Impossible de créer la session.",
    };
  }

  redirect("/admin");
}
