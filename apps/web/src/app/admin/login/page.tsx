import Link from "next/link";
import { redirect } from "next/navigation";
import { ArkSymbol } from "@ark/ui";
import { getAdminSession, getExpectedAdminEmail, isAdminConfigured } from "@/lib/admin-auth";
import styles from "../admin.module.css";
import { LoginForm } from "./LoginForm";

export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  const existing = await getAdminSession();
  if (existing) {
    redirect("/admin");
  }

  return (
    <div className={styles.loginPage}>
      <div className={styles.loginCard}>
        <div className={styles.loginHead}>
          <ArkSymbol height={28} />
          <div>
            <span className={styles.kicker}>
              4RK // ACCESS <span className={styles.redDot} aria-hidden="true" />
            </span>
            <h1 className={styles.loginTitle}>Studio</h1>
          </div>
        </div>

        <LoginForm configured={isAdminConfigured()} defaultEmail={getExpectedAdminEmail()} />

        <div className={styles.loginFoot}>
          <Link href="/en" className={styles.ghostLink}>
            ← Retour au site
          </Link>
        </div>
      </div>
    </div>
  );
}
