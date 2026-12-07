import Link from "next/link";
import { notFound } from "next/navigation";
import { getServices, getSiteSettings } from "@/lib/content";
import { isLang } from "@/lib/i18n";
import styles from "../subpage.module.css";

export const dynamic = "force-dynamic";

export default async function ServicesPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const [services, settings] = await Promise.all([getServices(), getSiteSettings()]);
  const sec = settings.sections.services;

  return (
    <section className={styles.wrap}>
      <span className={styles.kicker}>{sec.kicker[lang]}</span>
      <h1 className={styles.title}>{sec.title[lang]}</h1>
      <p className={styles.lead}>{sec.sub[lang]}</p>

      <div className={styles.servicesGrid}>
        {services.map((s) => (
          <div key={s.id} className={styles.serviceCell}>
            <span className={styles.code}>{s.code}</span>
            <h2>{s.title[lang]}</h2>
            <p>{s.detail[lang]}</p>
            <span className={styles.deliv}>{s.deliverable[lang]}</span>
          </div>
        ))}
      </div>

      <Link href={`/${lang}/contact`} className={styles.cta}>
        {sec.cta[lang]}
      </Link>
    </section>
  );
}
