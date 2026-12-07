import { notFound } from "next/navigation";
import { SocialCircles } from "@/components/SocialCircles";
import { getSiteSettings, getSocialLinks } from "@/lib/content";
import { isLang } from "@/lib/i18n";
import styles from "../subpage.module.css";

export const dynamic = "force-dynamic";

export default async function AboutPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const [settings, socials] = await Promise.all([getSiteSettings(), getSocialLinks()]);
  const sec = settings.sections.about;

  return (
    <section className={styles.wrap}>
      <span className={styles.kicker}>{sec.kicker[lang]}</span>
      <h1 className={styles.title}>{settings.brand.name}</h1>
      <p className={styles.lead}>{settings.brand.tagline[lang]}</p>

      <div className={styles.prose}>
        <p>{sec.body[lang]}</p>
        {sec.extraParagraphs[lang].map((p, i) => (
          <p key={`extra-${i}`}>{p}</p>
        ))}
        {settings.manifesto[lang].map((line, i) => (
          <p key={i} style={{ color: "var(--ark-mute)" }}>
            {line}
          </p>
        ))}
      </div>

      <div className={styles.divider}>
        <SocialCircles
          lang={lang}
          socials={socials}
          everywhereText={settings.brand.everywhere[lang]}
          variant="circles"
        />
      </div>
    </section>
  );
}
