import { notFound } from "next/navigation";
import { SocialCircles } from "@/components/SocialCircles";
import { TelegraphMail } from "@/components/TelegraphMail";
import { getSiteSettings, getSocialLinks } from "@/lib/content";
import { isLang } from "@/lib/i18n";
import styles from "../subpage.module.css";

export const dynamic = "force-dynamic";

export default async function ContactPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const [settings, socials] = await Promise.all([getSiteSettings(), getSocialLinks()]);
  const sec = settings.sections.contact;

  return (
    <section className={styles.wrap}>
      <span className={styles.kicker}>{sec.kicker[lang]}</span>
      <h1 className={styles.title}>{sec.title[lang]}</h1>
      <p className={styles.lead}>{sec.sub[lang]}</p>

      <div className={styles.divider}>
        <TelegraphMail
          lang={lang}
          email={sec.email}
          copiedLabel={sec.copied[lang]}
          copyHintLabel={sec.copyHint[lang]}
        />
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
