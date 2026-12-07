import Link from "next/link";
import { Wordmark } from "@ark/ui";
import { COPY, SOCIALS, type Lang } from "@/lib/i18n";
import styles from "./SiteFooter.module.css";

interface Props {
  lang: Lang;
}

export function SiteFooter({ lang }: Props) {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.left}>
          <Link href={`/${lang}`} className={styles.logo} aria-label="Ark">
            <Wordmark height={14} />
          </Link>
          <span className={styles.tagline}>{COPY.tagline[lang]}</span>
        </div>

        <div className={styles.socials}>
          {SOCIALS.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="me noopener noreferrer">
              {s.label}
            </a>
          ))}
        </div>

        <div className={styles.right}>
          <span>© 2026 Ark</span>
          <span>4rk.app</span>
        </div>
      </div>
    </footer>
  );
}
