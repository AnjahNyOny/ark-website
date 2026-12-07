import type { SiteSocial } from "@/lib/content";
import { COPY, type Lang, type SocialIconKey } from "@/lib/i18n";
import { sanitizeSvg } from "@/lib/svg";
import styles from "./SocialCircles.module.css";

interface Props {
  lang: Lang;
  socials?: SiteSocial[];
  everywhereText?: string;
  variant?: "circles" | "footer";
}

export function SocialGlyph({
  iconKey,
  customSvg,
  size,
}: {
  iconKey: SocialIconKey;
  customSvg?: string | null;
  size: number;
}) {
  const safeCustom = customSvg ? sanitizeSvg(customSvg) : null;
  if (safeCustom) {
    return (
      <span
        style={{
          width: size,
          height: size,
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
        }}
        aria-hidden="true"
        dangerouslySetInnerHTML={{ __html: safeCustom }}
      />
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {iconKey === "x" && <path d="M5 5l14 14M19 5L5 19" />}
      {iconKey === "instagram" && (
        <>
          <rect x="4" y="4" width="16" height="16" rx="5" />
          <circle cx="12" cy="12" r="3.6" />
        </>
      )}
      {iconKey === "tiktok" && (
        <>
          <path d="M11.5 4v11a3.5 3.5 0 1 1-3.5-3.5" />
          <path d="M11.5 4a5 5 0 0 0 5 5" />
        </>
      )}
      {iconKey === "facebook" && <path d="M15.5 4.5H14a3.5 3.5 0 0 0-3.5 3.5V20M7.5 11.5h7" />}
      {iconKey === "pinterest" && (
        <>
          <path d="M12.5 10.5L9.5 20" />
          <path d="M8.6 14.6A5 5 0 1 1 12 16" />
        </>
      )}
      {iconKey === "github" && (
        <path d="M9 19c-4.5 1.4-4.5-2.5-6-3m12 6v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
      )}
      {iconKey === "linkedin" && (
        <>
          <rect x="4" y="4" width="16" height="16" rx="2.5" />
          <path d="M8.5 10.5v5.5M8.5 8v.1M12 16v-3.5a2 2 0 0 1 4 0V16" />
        </>
      )}
      {iconKey === "youtube" && (
        <>
          <rect x="3" y="6" width="18" height="12" rx="3.5" />
          <path d="M10.5 9.5L15 12l-4.5 2.5z" />
        </>
      )}
      {iconKey === "dribbble" && (
        <>
          <circle cx="12" cy="12" r="8.5" />
          <path d="M5.5 9.5c4.5 0 9-.8 12.8-3.2M18.5 13.5c-4.2-1-8.5.4-11.4 3.8M9 4.2c2.8 3.6 5.2 8.2 6.3 15.5" />
        </>
      )}
      {iconKey === "mail" && (
        <>
          <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
          <path d="M4.5 7l7.5 5.5L19.5 7" />
        </>
      )}
      {(iconKey === "globe" || iconKey === "custom") && (
        <>
          <circle cx="12" cy="12" r="8.5" />
          <path d="M3.5 12h17M12 3.5a13 13 0 0 1 0 17M12 3.5a13 13 0 0 0 0 17" />
        </>
      )}
    </svg>
  );
}

/**
 * Icônes sociales (pilotées depuis Neon Postgres via /admin) :
 * - variant="circles" : grands cercles 52px + mention "@by4rk, everywhere."
 * - variant="footer"  : version discrète pour le pied de page
 */
export function SocialCircles({ lang, socials = [], everywhereText, variant = "circles" }: Props) {
  if (variant === "footer") {
    return (
      <div className={styles.footerRow}>
        {socials.map((s) => (
          <a
            key={s.id}
            href={s.href}
            aria-label={s.label}
            rel="me noopener noreferrer"
            target="_blank"
            className={styles.footerIcon}
          >
            <SocialGlyph iconKey={s.iconKey} customSvg={s.iconSvg} size={17} />
          </a>
        ))}
      </div>
    );
  }

  return (
    <div className={styles.circles}>
      {socials.map((s) => (
        <a
          key={s.id}
          href={s.href}
          aria-label={s.label}
          rel="me noopener noreferrer"
          target="_blank"
          className={styles.circle}
        >
          <SocialGlyph iconKey={s.iconKey} customSvg={s.iconSvg} size={20} />
        </a>
      ))}
      <span className={styles.every}>{everywhereText ?? COPY.everywhere[lang]}</span>
    </div>
  );
}
