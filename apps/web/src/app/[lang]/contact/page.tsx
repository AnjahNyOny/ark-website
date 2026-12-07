import { notFound } from "next/navigation";
import { SocialCircles } from "@/components/SocialCircles";
import { TelegraphMail } from "@/components/TelegraphMail";
import { COPY, isLang } from "@/lib/i18n";
import styles from "../subpage.module.css";

export default async function ContactPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();

  return (
    <section className={styles.wrap}>
      <span className={styles.kicker}>{COPY.sections.contact.kicker[lang]}</span>
      <h1 className={styles.title}>{COPY.sections.contact.title[lang]}</h1>
      <p className={styles.lead}>{COPY.sections.contact.sub[lang]}</p>

      <div className={styles.divider}>
        <TelegraphMail lang={lang} />
      </div>

      <div className={styles.divider}>
        <SocialCircles lang={lang} variant="circles" />
      </div>
    </section>
  );
}
