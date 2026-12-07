import { notFound } from "next/navigation";
import { getNowEntries, getSiteSettings } from "@/lib/content";
import { isLang } from "@/lib/i18n";
import styles from "../subpage.module.css";

export const dynamic = "force-dynamic";

export default async function NowPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const [entries, settings] = await Promise.all([getNowEntries(), getSiteSettings()]);
  const sec = settings.sections.now;

  return (
    <section className={styles.wrap}>
      <span className={styles.kicker}>
        {sec.kicker[lang]} · {sec.updated[lang]}
      </span>
      <h1 className={styles.title}>{sec.title[lang]}</h1>
      <p className={styles.lead}>{sec.lead[lang]}</p>

      <div className={styles.list}>
        {entries.map((item) => (
          <div key={item.id} className={styles.row}>
            <span className={styles.code}>{item.date}</span>
            <p className={styles.rowDesc} style={{ gridColumn: "2 / -1", color: "var(--fg)" }}>
              {item.text[lang]}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
