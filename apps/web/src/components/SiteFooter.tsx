import Link from "next/link";
import { DEFAULT_SITE_COPY, type SiteCopyData } from "@ark/db/site-copy";
import { ArkSymbol } from "@ark/ui";
import { SocialCircles } from "@/components/SocialCircles";
import type { SiteSocial } from "@/lib/content";
import type { Lang } from "@/lib/i18n";
import styles from "./SiteFooter.module.css";

interface Props {
  lang: Lang;
  settings?: SiteCopyData;
  socials?: SiteSocial[];
}

export function SiteFooter({ lang, settings = DEFAULT_SITE_COPY, socials = [] }: Props) {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.left}>
          <Link href={`/${lang}`} className={styles.logo} aria-label={settings.brand.name}>
            <ArkSymbol height={15} />
          </Link>
          <span>{settings.brand.copyright}</span>
          <span className={styles.tagline}>{settings.brand.tagline[lang]}</span>
        </div>

        <SocialCircles lang={lang} socials={socials} variant="footer" />

        <div className={styles.right}>
          <span>{settings.brand.domain}</span>
        </div>
      </div>
    </footer>
  );
}
