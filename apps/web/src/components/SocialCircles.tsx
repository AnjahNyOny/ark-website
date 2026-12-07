import { COPY, SOCIALS, type Lang, type SocialId } from "@/lib/i18n";
import styles from "./SocialCircles.module.css";

interface Props {
  lang: Lang;
  variant?: "circles" | "footer";
}

function SocialGlyph({ id, size }: { id: SocialId; size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {id === "x" && <path d="M5 5l14 14M19 5L5 19" />}
      {id === "instagram" && (
        <>
          <rect x="4" y="4" width="16" height="16" rx="5" />
          <circle cx="12" cy="12" r="3.6" />
        </>
      )}
      {id === "tiktok" && (
        <>
          <path d="M11.5 4v11a3.5 3.5 0 1 1-3.5-3.5" />
          <path d="M11.5 4a5 5 0 0 0 5 5" />
        </>
      )}
      {id === "facebook" && <path d="M15.5 4.5H14a3.5 3.5 0 0 0-3.5 3.5V20M7.5 11.5h7" />}
      {id === "pinterest" && (
        <>
          <path d="M12.5 10.5L9.5 20" />
          <path d="M8.6 14.6A5 5 0 1 1 12 16" />
        </>
      )}
    </svg>
  );
}

/**
 * Icônes sociales originales de la v1 (@by4rk) :
 * - variant="circles" : grands cercles 52px + "@by4rk, everywhere." (section Contact / About)
 * - variant="footer"  : version discrète pour le pied de page
 */
export function SocialCircles({ lang, variant = "circles" }: Props) {
  if (variant === "footer") {
    return (
      <div className={styles.footerRow}>
        {SOCIALS.map((s) => (
          <a
            key={s.id}
            href={s.href}
            aria-label={s.label}
            rel="me noopener noreferrer"
            target="_blank"
            className={styles.footerIcon}
          >
            <SocialGlyph id={s.id} size={17} />
          </a>
        ))}
      </div>
    );
  }

  return (
    <div className={styles.circles}>
      {SOCIALS.map((s) => (
        <a
          key={s.id}
          href={s.href}
          aria-label={s.label}
          rel="me noopener noreferrer"
          target="_blank"
          className={styles.circle}
        >
          <SocialGlyph id={s.id} size={20} />
        </a>
      ))}
      <span className={styles.every}>{COPY.everywhere[lang]}</span>
    </div>
  );
}
