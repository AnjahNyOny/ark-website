import Link from "next/link";
import { notFound } from "next/navigation";
import { SERVICES } from "@/lib/content";
import { COPY, isLang } from "@/lib/i18n";
import styles from "../subpage.module.css";

export default async function ServicesPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();

  return (
    <section className={styles.wrap}>
      <span className={styles.kicker}>{COPY.sections.services.kicker[lang]}</span>
      <h1 className={styles.title}>{COPY.sections.services.title[lang]}</h1>
      <p className={styles.lead}>{COPY.sections.services.sub[lang]}</p>

      <div className={styles.servicesGrid}>
        {SERVICES.map((s) => (
          <div key={s.code} className={styles.serviceCell}>
            <span className={styles.code}>{s.code}</span>
            <h2>{s.title[lang]}</h2>
            <p>{s.detail[lang]}</p>
            <span className={styles.deliv}>{s.deliverable[lang]}</span>
          </div>
        ))}
      </div>

      <Link href={`/${lang}/contact`} className={styles.cta}>
        {COPY.sections.services.cta[lang]}
      </Link>
    </section>
  );
}
