"use client";

import { useActionState } from "react";
import { loginAction, type LoginState } from "./actions";
import styles from "../admin.module.css";

interface Props {
  configured: boolean;
  defaultEmail: string;
}

const initialState: LoginState = {};

export function LoginForm({ configured, defaultEmail }: Props) {
  const [state, formAction, pending] = useActionState(loginAction, initialState);

  return (
    <form action={formAction} className={styles.loginForm}>
      {!configured && (
        <div className={styles.noticeWarn}>
          <code>ADMIN_PASSWORD_HASH</code> (ou <code>ADMIN_PASSWORD</code>) est absent de <code>.env</code>. Lancez{" "}
          <code>pnpm admin:hash</code> pour générer vos identifiants.
        </div>
      )}

      {state.error && <div className={styles.noticeError}>{state.error}</div>}

      <label className={styles.field}>
        <span className={styles.label}>Identifiant</span>
        <input
          name="email"
          type="email"
          autoComplete="username"
          required
          defaultValue={defaultEmail}
          placeholder="contact@4rk.app"
          className={styles.input}
        />
      </label>

      <label className={styles.field}>
        <span className={styles.label}>Mot de passe</span>
        <input
          name="password"
          type="password"
          autoComplete="current-password"
          required
          placeholder="••••••••••••"
          className={styles.input}
        />
      </label>

      <button type="submit" disabled={pending} className={styles.btnPrimary} style={{ width: "100%" }}>
        {pending ? "Vérification…" : "Entrer dans le studio"}
      </button>
    </form>
  );
}
