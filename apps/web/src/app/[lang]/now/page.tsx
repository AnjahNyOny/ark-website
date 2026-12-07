import { notFound } from "next/navigation";
import { NOW_ITEMS } from "@/lib/content";
import { COPY, isLang } from "@/lib/i18n";
import styles from "../subpage.module.css";

export default async function NowPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();

  return (
    <section className={styles.wrap}>
      <span className={styles.kicker}>
        {COPY.sections.now.kicker[lang]} · {COPY.sections.now.updated[lang]}
      </span>
      <h1 className={styles.title}>{COPY.sections.now.title[lang]}</h1>
      <p className={styles.lead}>{COPY.sections.now.lead[lang]}</p>

      <div className={styles.list}>
        {NOW_ITEMS.map((item, idx) => (
          <div key={idx} className={styles.row}>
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
