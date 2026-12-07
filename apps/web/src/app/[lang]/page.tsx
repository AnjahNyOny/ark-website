import Link from "next/link";
import { notFound } from "next/navigation";
import { AppMark } from "@/components/AppMarks";
import { CosmosHero, CosmosManifesto } from "@/components/CosmosHero";
import { ProjectVisual } from "@/components/ProjectVisual";
import { SocialCircles } from "@/components/SocialCircles";
import { TelegraphMail } from "@/components/TelegraphMail";
import {
  getDemos,
  getNotes,
  getProjects,
  getServices,
  getSiteSettings,
  getSocialLinks,
} from "@/lib/content";
import { isLang } from "@/lib/i18n";
import styles from "./home.module.css";

export const dynamic = "force-dynamic";

export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();

  const [projects, demos, notes, services, settings, socials] = await Promise.all([
    getProjects(),
    getDemos(),
    getNotes(),
    getServices(),
    getSiteSettings(),
    getSocialLinks(),
  ]);

  const sec = settings.sections;

  return (
    <div className={styles.page}>
      {/* HERO C + MANIFESTE ILLUMINÉ AU SCROLL */}
      <CosmosHero lang={lang} settings={settings} />
      <CosmosManifesto lang={lang} settings={settings} />

      {/* 01 PROJETS — GALERIE EN QUINCONCE (C) */}
      <section className={styles.band}>
        <div className={styles.bandHead}>
          <div>
            <span className={styles.kicker}>{sec.projects.kicker[lang]}</span>
            <p className={styles.sub}>{sec.projects.sub[lang]}</p>
          </div>
          <Link href={`/${lang}/projects`} className={styles.moreLink}>
            {sec.projects.all[lang]}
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
                <ProjectVisual kind={p.visual} customSvg={p.iconSvg} />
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
            <span className={styles.kicker}>{sec.demos.kicker[lang]}</span>
            <p className={styles.sub}>{sec.demos.sub[lang]}</p>
          </div>
          <Link href={`/${lang}/demos`} className={styles.moreLink}>
            {sec.demos.all[lang]}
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
                    <AppMark id={d.mark} customSvg={d.iconSvg} />
                  </span>
                  <span className={styles.rowNum}>{d.code}</span>
                </span>
                <h3 className={styles.rowTitle}>{d.title}</h3>
                <p className={styles.rowDesc}>{d.summary[lang]}</p>
                <span className={styles.rowMeta}>
                  {d.runtime}
                  {isExt ? " ↗" : ""}
                </span>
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
                <span className={styles.kicker}>{sec.notes.kicker[lang]}</span>
                <h2 className={styles.secTitle}>{sec.notes.title[lang]}</h2>
              </div>
              <Link href={`/${lang}/notes`} className={styles.moreLink}>
                {sec.notes.all[lang]}
              </Link>
            </div>

            <ul className={styles.noteList}>
              {notes.map((n) => (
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
            <span className={styles.kicker}>{sec.now.kicker[lang]}</span>
            <h2 className={styles.secTitle}>{sec.now.title[lang]}</h2>
            <p className={styles.nowLead}>{sec.now.lead[lang]}</p>
            <div className={styles.nowFoot}>
              <span className={styles.nowStamp}>{sec.now.updated[lang]}</span>
              <Link href={`/${lang}/now`} className={styles.moreLink}>
                {sec.now.moreLink[lang]}
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* 05 WORK TOGETHER / SERVICES — GRILLE 3 COLONNES (A) */}
      <section className={styles.band}>
        <div className={styles.bandHead}>
          <div>
            <span className={styles.kicker}>{sec.services.kicker[lang]}</span>
            <h2 className={styles.secTitle}>{sec.services.title[lang]}</h2>
          </div>
          <p className={styles.sub}>{sec.services.sub[lang]}</p>
        </div>

        <div className={styles.servicesGrid}>
          {services.map((s) => (
            <div key={s.id} className={styles.serviceCell}>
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
          <span className={styles.kicker}>{sec.about.kicker[lang]}</span>
          <div className={styles.aboutContent}>
            <p className={styles.aboutBody}>{sec.about.body[lang]}</p>
            <Link href={`/${lang}/about`} className={styles.moreLink}>
              {sec.about.moreLink[lang]}
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.contact}>
        <span className={styles.kicker}>{sec.contact.kicker[lang]}</span>
        <TelegraphMail
          lang={lang}
          email={sec.contact.email}
          copiedLabel={sec.contact.copied[lang]}
          copyHintLabel={sec.contact.copyHint[lang]}
        />
        <p className={styles.sub}>{sec.contact.sub[lang]}</p>
        <SocialCircles
          lang={lang}
          socials={socials}
          everywhereText={settings.brand.everywhere[lang]}
          variant="circles"
        />
      </section>
    </div>
  );
}
