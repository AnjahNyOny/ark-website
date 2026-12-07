import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectVisual } from "@/components/ProjectVisual";
import { getProjects } from "@/lib/content";
import { COPY, isLang } from "@/lib/i18n";
import styles from "../subpage.module.css";

export const dynamic = "force-dynamic";

export default async function ProjectsPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const projects = await getProjects();

  return (
    <section className={styles.wrap}>
      <span className={styles.kicker}>{COPY.sections.projects.kicker[lang]}</span>
      <h1 className={styles.title}>{COPY.sections.projects.title[lang]}</h1>
      <p className={styles.lead}>{COPY.sections.projects.sub[lang]}</p>

      <div className={styles.gallery}>
        {projects.map((p) => (
          <Link key={p.slug} href={`/${lang}/projects/${p.slug}`} className={styles.plate}>
            <div className={styles.frame}>
              <ProjectVisual kind={p.visual} />
              <span className={styles.frameCode}>{p.code}</span>
            </div>
            <div className={styles.caption}>
              <div className={styles.captionTop}>
                <h2>{p.title}</h2>
                <span>{p.year}</span>
              </div>
              <p>{p.summary[lang]}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
