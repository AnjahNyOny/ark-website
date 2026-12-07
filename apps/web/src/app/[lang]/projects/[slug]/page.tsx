import Link from "next/link";
import { notFound } from "next/navigation";
import { AppMark } from "@/components/AppMarks";
import { ProjectVisual } from "@/components/ProjectVisual";
import { getProjectBySlug } from "@/lib/content";
import { COPY, isLang } from "@/lib/i18n";
import styles from "../../subpage.module.css";

export const dynamic = "force-dynamic";

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  if (!isLang(lang)) notFound();
  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <article className={styles.wrap}>
      <Link href={`/${lang}/projects`} className={styles.back}>
        {COPY.sections.projects.back[lang]}
      </Link>
      <span className={styles.kicker}>
        {project.code} · {project.category[lang]}
      </span>
      <div className={styles.titleRow}>
        <span className={styles.titleBadge}>
          <AppMark id={project.visual} />
        </span>
        <h1 className={styles.title} style={{ marginBottom: 0 }}>
          {project.title}
        </h1>
      </div>
      <p className={styles.lead} style={{ marginTop: 18 }}>
        {project.summary[lang]}
      </p>

      <div className={styles.specGrid}>
        <div className={styles.specCell}>
          <span className={styles.specLabel}>{lang === "en" ? "Year" : "Année"}</span>
          <span className={styles.specVal}>{project.year}</span>
        </div>
        <div className={styles.specCell}>
          <span className={styles.specLabel}>{lang === "en" ? "Type" : "Type"}</span>
          <span className={styles.specVal}>{project.category[lang]}</span>
        </div>
        <div className={styles.specCell}>
          <span className={styles.specLabel}>{lang === "en" ? "Status" : "Statut"}</span>
          <span className={styles.specVal}>{COPY.status[project.status][lang]}</span>
        </div>
        <div className={styles.specCell}>
          <span className={styles.specLabel}>Stack</span>
          <span className={styles.specVal}>{project.stack.join(" · ") || "—"}</span>
        </div>
      </div>

      <div className={styles.frame}>
        <ProjectVisual kind={project.visual} />
        <span className={styles.frameCode}>{project.code}</span>
      </div>

      <div className={styles.detailBody}>
        <div>
          <h2>{COPY.sections.projects.idea[lang]}</h2>
          <p>{project.idea[lang]}</p>
        </div>
        {project.craft[lang] && (
          <div>
            <h2>{COPY.sections.projects.craft[lang]}</h2>
            <p>{project.craft[lang]}</p>
          </div>
        )}
      </div>

      {(project.liveUrl || project.repoUrl) && (
        <div className={styles.socialRow}>
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
              {lang === "en" ? "Visit live ↗" : "Voir en ligne ↗"}
            </a>
          )}
          {project.repoUrl && (
            <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
              GitHub ↗
            </a>
          )}
        </div>
      )}
    </article>
  );
}
