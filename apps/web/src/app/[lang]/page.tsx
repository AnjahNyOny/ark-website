import Link from "next/link";
import { notFound } from "next/navigation";
import { AppMark } from "@/components/AppMarks";
import { CosmosHero, CosmosManifesto } from "@/components/CosmosHero";
import { ProjectVisual } from "@/components/ProjectVisual";
import { SocialCircles } from "@/components/SocialCircles";
import { TelegraphMail } from "@/components/TelegraphMail";
import { getDemos, getProjects, NOTES, SERVICES } from "@/lib/content";
import { COPY, isLang } from "@/lib/i18n";
import styles from "./home.module.css";

export const dynamic = "force-dynamic";

export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();

  const [projects, demos] = await Promise.all([getProjects(), getDemos()]);

  return (
    <div className={styles.page}>
      {/* HERO C + MANIFESTE ILLUMINÉ AU SCROLL */}
      <CosmosHero lang={lang} />
      <CosmosManifesto lang={lang} />

      {/* 01 PROJETS — GALERIE EN QUINCONCE (C) */}
      <section className={styles.band}>
        <div className={styles.bandHead}>
          <div>
            <span className={styles.kicker}>{COPY.sections.projects.kicker[lang]}</span>
            <p className={styles.sub}>{COPY.sections.projects.sub[lang]}</p>
          </div>
          <Link href={`/${lang}/projects`} className={styles.moreLink}>
            {COPY.sections.projects.all[lang]}
          </Link>
        </div>

        <div className={styles.gallery}>
          {projects.map((p, idx) => (
            <Link
              key={p.slug}
              href={`/${lang}/projects/${p.slug}`}
              className={`${styles.plate} ${idx % 2 === 1 ? styles.plateOffset : ""}`}
            >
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

      {/* 02 DÉMOS — INDEX ÉPURÉ (C) */}
      <section className={styles.band}>
        <div className={styles.bandHead}>
          <div>
            <span className={styles.kicker}>{COPY.sections.demos.kicker[lang]}</span>
            <p className={styles.sub}>{COPY.sections.demos.sub[lang]}</p>
          </div>
          <Link href={`/${lang}/demos`} className={styles.moreLink}>
            {COPY.sections.demos.all[lang]}
          </Link>
        </div>

        <div className={styles.editorialList}>
          {demos.map((d) => {
            const href = d.kind === "external" && d.url ? d.url : `/${lang}/demos`;
            const isExt = d.kind === "external" && Boolean(d.url);
            const inner = (
              <>
                <span className={styles.demoId}>
                  <span className={styles.demoIcon}>
                    <AppMark id={d.mark} />
                  </span>
                  <span className={styles.rowNum}>{d.code}</span>
                </span>
                <h3 className={styles.rowTitle}>{d.title}</h3>
                <p className={styles.rowDesc}>{d.summary[lang]}</p>
                <span className={styles.rowMeta}>{d.runtime}{isExt ? " ↗" : ""}</span>
              </>
            );
            return isExt ? (
              <a key={d.slug} href={href} target="_blank" rel="noopener noreferrer" className={styles.editorialRow}>
                {inner}
              </a>
            ) : (
              <Link key={d.slug} href={href} className={styles.editorialRow}>
                {inner}
              </Link>
            );
          })}
        </div>
      </section>

      {/* 03 FIELD NOTES & 04 NOW — GRILLE PRÉCISION (A) */}
      <section className={styles.band}>
        <div className={styles.dualGrid}>
          <div>
            <div className={styles.inlineHead}>
              <div>
                <span className={styles.kicker}>{COPY.sections.notes.kicker[lang]}</span>
                <h2 className={styles.secTitle}>{COPY.sections.notes.title[lang]}</h2>
              </div>
              <Link href={`/${lang}/notes`} className={styles.moreLink}>
                {COPY.sections.notes.all[lang]}
              </Link>
            </div>

            <ul className={styles.noteList}>
              {NOTES.map((n) => (
                <li key={n.slug}>
                  <Link href={`/${lang}/notes/${n.slug}`} className={styles.noteLink}>
                    <span className={styles.code}>{n.date}</span>
                    <div>
                      <h3>{n.title[lang]}</h3>
                      <p>{n.excerpt[lang]}</p>
                    </div>
                    <span className={styles.readTime}>{n.readTime}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <aside className={styles.nowBox}>
            <span className={styles.kicker}>{COPY.sections.now.kicker[lang]}</span>
            <h2 className={styles.secTitle}>{COPY.sections.now.title[lang]}</h2>
            <p className={styles.nowLead}>{COPY.sections.now.lead[lang]}</p>
            <div className={styles.nowFoot}>
              <span className={styles.nowStamp}>{COPY.sections.now.updated[lang]}</span>
              <Link href={`/${lang}/now`} className={styles.moreLink}>
                {lang === "en" ? "Full log →" : "Journal complet →"}
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* 05 WORK TOGETHER / SERVICES — GRILLE 3 COLONNES (A) */}
      <section className={styles.band}>
        <div className={styles.bandHead}>
          <div>
            <span className={styles.kicker}>{COPY.sections.services.kicker[lang]}</span>
            <h2 className={styles.secTitle}>{COPY.sections.services.title[lang]}</h2>
          </div>
          <p className={styles.sub}>{COPY.sections.services.sub[lang]}</p>
        </div>

        <div className={styles.servicesGrid}>
          {SERVICES.map((s) => (
            <div key={s.code} className={styles.serviceCell}>
              <span className={styles.code}>{s.code}</span>
              <h3>{s.title[lang]}</h3>
              <p>{s.detail[lang]}</p>
              <span className={styles.deliv}>{s.deliverable[lang]}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 06 ABOUT + 07 CONTACT (A) */}
      <section className={styles.band}>
        <div className={styles.aboutBand}>
          <span className={styles.kicker}>{COPY.sections.about.kicker[lang]}</span>
          <div className={styles.aboutContent}>
            <p className={styles.aboutBody}>{COPY.sections.about.body[lang]}</p>
            <Link href={`/${lang}/about`} className={styles.moreLink}>
              {lang === "en" ? "Read more →" : "En savoir plus →"}
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.contact}>
        <span className={styles.kicker}>{COPY.sections.contact.kicker[lang]}</span>
        <TelegraphMail lang={lang} />
        <p className={styles.sub}>{COPY.sections.contact.sub[lang]}</p>
        <SocialCircles lang={lang} variant="circles" />
      </section>
    </div>
  );
}
