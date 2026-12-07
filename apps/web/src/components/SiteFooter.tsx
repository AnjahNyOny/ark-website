import Link from "next/link";
import { ArkSymbol } from "@ark/ui";
import { SocialCircles } from "@/components/SocialCircles";
import { COPY, type Lang } from "@/lib/i18n";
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
            <ArkSymbol height={15} />
          </Link>
          <span>© 2026 Ark</span>
          <span className={styles.tagline}>{COPY.tagline[lang]}</span>
        </div>

        <SocialCircles lang={lang} variant="footer" />

        <div className={styles.right}>
          <span>4rk.app</span>
        </div>
      </div>
    </footer>
  );
}
