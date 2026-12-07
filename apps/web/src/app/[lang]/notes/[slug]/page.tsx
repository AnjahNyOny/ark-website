import Link from "next/link";
import { notFound } from "next/navigation";
import { getNoteBySlug, getSiteSettings } from "@/lib/content";
import { isLang } from "@/lib/i18n";
import styles from "../../subpage.module.css";

export const dynamic = "force-dynamic";

export default async function NoteDetailPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  if (!isLang(lang)) notFound();
  const [note, settings] = await Promise.all([getNoteBySlug(slug), getSiteSettings()]);
  if (!note) notFound();

  return (
    <article className={styles.wrap}>
      <Link href={`/${lang}/notes`} className={styles.back}>
        {settings.sections.notes.back[lang]}
      </Link>
      <span className={styles.kicker}>
        {note.date} · {note.readTime}
      </span>
      <h1 className={styles.title}>{note.title[lang]}</h1>
      <p className={styles.lead}>{note.excerpt[lang]}</p>

      <div className={styles.prose}>
        {note.body[lang].map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>
    </article>
  );
}
