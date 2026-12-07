import Link from "next/link";
import { notFound } from "next/navigation";
import { NOTES } from "@/lib/content";
import { COPY, isLang } from "@/lib/i18n";
import styles from "../subpage.module.css";

export default async function NotesPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();

  return (
    <section className={styles.wrap}>
      <span className={styles.kicker}>{COPY.sections.notes.kicker[lang]}</span>
      <h1 className={styles.title}>{COPY.sections.notes.title[lang]}</h1>
      <p className={styles.lead}>{COPY.sections.notes.sub[lang]}</p>

      <div className={styles.list}>
        {NOTES.map((n) => (
          <Link key={n.slug} href={`/${lang}/notes/${n.slug}`} className={styles.row}>
            <span className={styles.code}>{n.date}</span>
            <h2 className={styles.rowTitle}>{n.title[lang]}</h2>
            <p className={styles.rowDesc}>{n.excerpt[lang]}</p>
            <span className={styles.meta}>{n.readTime}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
