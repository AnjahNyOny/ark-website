import { notFound } from "next/navigation";
import { AppMark } from "@/components/AppMarks";
import { getDemos, getSiteSettings } from "@/lib/content";
import { isLang, STATUS_LABELS } from "@/lib/i18n";
import styles from "../subpage.module.css";

export const dynamic = "force-dynamic";

export default async function DemosPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const [demos, settings] = await Promise.all([getDemos(), getSiteSettings()]);
  const sec = settings.sections.demos;

  return (
    <section className={styles.wrap}>
      <span className={styles.kicker}>{sec.kicker[lang]}</span>
      <h1 className={styles.title}>{sec.title[lang]}</h1>
      <p className={styles.lead}>{sec.sub[lang]}</p>

      <div className={styles.list}>
        {demos.map((d) => {
          const content = (
            <>
              <span className={styles.demoId}>
                <span className={styles.demoIcon}>
                  <AppMark id={d.mark} customSvg={d.iconSvg} />
                </span>
                <span className={styles.code}>{d.code}</span>
              </span>
              <h2 className={styles.rowTitle}>{d.title}</h2>
              <p className={styles.rowDesc}>{d.summary[lang]}</p>
              <span className={styles.meta}>
                {d.runtime} · {STATUS_LABELS[d.status][lang]}
                {d.kind === "external" && d.url ? " ↗" : ""}
              </span>
            </>
          );

          return d.kind === "external" && d.url ? (
            <a key={d.slug} href={d.url} target="_blank" rel="noopener noreferrer" className={styles.row}>
              {content}
            </a>
          ) : (
            <div key={d.slug} className={styles.row}>
              {content}
            </div>
          );
        })}
      </div>
    </section>
  );
}
