import { notFound } from "next/navigation";
import { COPY, isLang, SOCIALS } from "@/lib/i18n";
import styles from "../subpage.module.css";

export default async function AboutPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();

  return (
    <section className={styles.wrap}>
      <span className={styles.kicker}>{COPY.sections.about.kicker[lang]}</span>
      <h1 className={styles.title}>Anjah Rakotovao — Ark</h1>
      <p className={styles.lead}>{COPY.tagline[lang]}</p>

      <div className={styles.prose}>
        <p>{COPY.sections.about.body[lang]}</p>
        {COPY.manifesto[lang].map((line, i) => (
          <p key={i} style={{ color: "var(--ark-mute)" }}>
            {line}
          </p>
        ))}
      </div>

      <div className={styles.socialRow}>
        {SOCIALS.map((s) => (
          <a key={s.label} href={s.href} target="_blank" rel="me noopener noreferrer">
            {s.label} ↗
          </a>
        ))}
      </div>
    </section>
  );
}
