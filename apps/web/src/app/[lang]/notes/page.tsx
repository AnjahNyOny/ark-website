import Link from "next/link";
import { notFound } from "next/navigation";
import { getNotes, getSiteSettings } from "@/lib/content";
import { isLang } from "@/lib/i18n";
import styles from "../subpage.module.css";

export const dynamic = "force-dynamic";

export default async function NotesPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const [notes, settings] = await Promise.all([getNotes(), getSiteSettings()]);
  const sec = settings.sections.notes;

  return (
    <section className={styles.wrap}>
      <span className={styles.kicker}>{sec.kicker[lang]}</span>
      <h1 className={styles.title}>{sec.title[lang]}</h1>
      <p className={styles.lead}>{sec.sub[lang]}</p>

      <div className={styles.list}>
        {notes.map((n) => (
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
