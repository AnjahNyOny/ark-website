"use client";

import { useState } from "react";
import { Wordmark } from "@ark/ui";
import {
  COPY,
  DEMOS,
  NAV_LABELS,
  NOTES,
  PROJECTS,
  SERVICES,
  type Lang,
  type NavId,
  type ProjectItem,
} from "../data";
import { CosmosManifesto } from "./CosmosText";
import styles from "./page.module.css";

const NAV_ORDER: NavId[] = ["projects", "demos", "notes", "now", "services", "about", "contact"];

type WhisperKey = "software" | "interfaces" | "silence";

/**
 * Direction C — "Silence"
 * Inspiration : Cosmos.so (gestion typographique calme et sculpturale, texte qui s'illumine
 * au scroll, mots interactifs qui révèlent des fragments visuels, galerie aérée en quinconce).
 */
export default function LabDirectionC() {
  const [lang, setLang] = useState<Lang>("en");
  const [whisper, setWhisper] = useState<WhisperKey | null>(null);
  const [focused, setFocused] = useState<ProjectItem | null>(null);
  const [copied, setCopied] = useState(false);

  const jumpTo = (id: NavId) => {
    const el = document.getElementById(`c-${id}`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const copyMail = async () => {
    try {
      await navigator.clipboard.writeText("contact@4rk.app");
    } catch {
      /* silencieux */
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className={styles.shell}>
      {/* Header éditorial léger */}
      <header className={styles.header}>
        <button type="button" className={styles.logoBtn} onClick={() => jumpTo("home")} aria-label="Ark">
          <Wordmark height={16} />
        </button>

        <nav className={styles.nav} aria-label="Editorial navigation">
          {NAV_ORDER.map((id) => (
            <button key={id} type="button" onClick={() => jumpTo(id)}>
              {NAV_LABELS[id][lang]}
            </button>
          ))}
        </nav>

        <button
          type="button"
          className={styles.lang}
          onClick={() => setLang((l) => (l === "en" ? "fr" : "en"))}
        >
          {lang === "en" ? "FR" : "EN"}
        </button>
      </header>

      <main>
        {/* HERO ÉDITORIAL — TYPOGRAPHIE VIVANTE FAÇON COSMOS */}
        <section id="c-home" className={styles.hero}>
          <div className={styles.heroInner}>
            <p className={styles.eyebrow}>
              <span>ARK · ANJAH RAKOTOVAO</span>
              <span>EST. 2026</span>
            </p>

            <h1 className={styles.statement}>
              {lang === "en" ? (
                <>
                  Shaping{" "}
                  <span
                    className={styles.keyword}
                    onMouseEnter={() => setWhisper("software")}
                    onMouseLeave={() => setWhisper(null)}
                  >
                    software
                  </span>
                  ,{" "}
                  <span
                    className={styles.keyword}
                    onMouseEnter={() => setWhisper("interfaces")}
                    onMouseLeave={() => setWhisper(null)}
                  >
                    interfaces
                  </span>
                  , and living tools — built in{" "}
                  <span
                    className={styles.keyword}
                    onMouseEnter={() => setWhisper("silence")}
                    onMouseLeave={() => setWhisper(null)}
                  >
                    silence
                  </span>
                  <span className={styles.redPeriod}>.</span>
                </>
              ) : (
                <>
                  Façonner des{" "}
                  <span
                    className={styles.keyword}
                    onMouseEnter={() => setWhisper("software")}
                    onMouseLeave={() => setWhisper(null)}
                  >
                    logiciels
                  </span>
                  , des{" "}
                  <span
                    className={styles.keyword}
                    onMouseEnter={() => setWhisper("interfaces")}
                    onMouseLeave={() => setWhisper(null)}
                  >
                    interfaces
                  </span>{" "}
                  et des outils vivants — construits en{" "}
                  <span
                    className={styles.keyword}
                    onMouseEnter={() => setWhisper("silence")}
                    onMouseLeave={() => setWhisper(null)}
                  >
                    silence
                  </span>
                  <span className={styles.redPeriod}>.</span>
                </>
              )}
            </h1>

            <p className={styles.whisperHint}>
              {lang === "en"
                ? "Hover highlighted words. Scroll to read."
                : "Survole les mots soulignés. Fais défiler pour lire."}
            </p>
          </div>

          {/* Carte flottante qui apparaît doucement au survol d'un mot-clé (effet Cosmos) */}
          <div className={`${styles.floatCard} ${whisper ? styles.floatVisible : ""}`} aria-hidden="true">
            <span className={styles.floatMeta}>
              {whisper === "software" && "01 · SYSTEMS & ENGINE"}
              {whisper === "interfaces" && "02 · TACTILE FORM"}
              {whisper === "silence" && "03 · MISSING KEYSTONE"}
            </span>
            <svg viewBox="0 0 200 120">
              {whisper === "software" && (
                <>
                  <rect x="28" y="24" width="144" height="72" rx="4" />
                  <line x1="28" y1="44" x2="172" y2="44" />
                  <line x1="50" y1="62" x2="118" y2="62" stroke="#D6C7AE" />
                  <line x1="50" y1="76" x2="146" y2="76" />
                </>
              )}
              {whisper === "interfaces" && (
                <>
                  <circle cx="100" cy="60" r="38" />
                  <circle cx="100" cy="60" r="22" stroke="#D6C7AE" />
                  <line x1="42" y1="60" x2="158" y2="60" strokeDasharray="2 5" />
                </>
              )}
              {(!whisper || whisper === "silence") && (
                <>
                  <path d="M56 106V60A44 44 0 0 1 95 16.5" stroke="#D6C7AE" />
                  <path d="M144 106V60A44 44 0 0 0 105 16.5" stroke="#D6C7AE" />
                  <line x1="100" y1="8" x2="100" y2="108" strokeDasharray="2 5" />
                </>
              )}
            </svg>
          </div>
        </section>

        {/* MANIFESTE ILLUMINÉ AU SCROLL */}
        <section className={styles.manifestoBand}>
          <CosmosManifesto lang={lang} />
        </section>

        {/* GALERIE EN QUINCONCE — PROJETS */}
        <section id="c-projects" className={styles.band}>
          <div className={styles.bandHead}>
            <span className={styles.cap}>01 · {COPY.sections.projects.title[lang]}</span>
            <p className={styles.capMute}>{COPY.sections.projects.sub[lang]}</p>
          </div>

          <div className={styles.gallery}>
            {PROJECTS.map((p, idx) => (
              <figure
                key={p.id}
                className={`${styles.plate} ${idx % 2 === 1 ? styles.plateOffset : ""}`}
                onClick={() => setFocused(p)}
              >
                <div className={styles.frame}>
                  <svg viewBox="0 0 320 220" aria-hidden="true">
                    {p.visual === "keystone" && (
                      <>
                        <path d="M90 205V115A70 70 0 0 1 154 45.4" />
                        <path d="M230 205V115A70 70 0 0 0 166 45.4" />
                        <path d="M116 205V118A44 44 0 0 1 154 74.5" stroke="#D6C7AE" />
                        <path d="M204 205V118A44 44 0 0 0 166 74.5" stroke="#D6C7AE" />
                        <line x1="160" y1="18" x2="160" y2="205" strokeDasharray="2 6" strokeOpacity="0.35" />
                      </>
                    )}
                    {p.visual === "wave" && (
                      <>
                        <path d="M24 110Q72 44 120 110T216 110T296 110" stroke="#D6C7AE" />
                        <path d="M24 110Q72 168 120 110T216 110T296 110" strokeOpacity="0.45" />
                        <line x1="24" y1="110" x2="296" y2="110" strokeOpacity="0.18" />
                      </>
                    )}
                    {p.visual === "lattice" && (
                      <>
                        {[48, 86, 124, 162, 200, 238, 272].map((x, i) => (
                          <line
                            key={x}
                            x1={x}
                            y1={42 + ((i * 23) % 64)}
                            x2={x}
                            y2={182}
                            stroke={i === 3 ? "#D6C7AE" : undefined}
                          />
                        ))}
                        <line x1="36" y1="182" x2="284" y2="182" strokeOpacity="0.25" />
                      </>
                    )}
                    {p.visual === "orbit" && (
                      <>
                        <circle cx="160" cy="110" r="68" strokeOpacity="0.35" />
                        <circle cx="160" cy="110" r="42" stroke="#D6C7AE" />
                        <circle cx="160" cy="110" r="14" />
                        <line x1="60" y1="110" x2="260" y2="110" strokeDasharray="2 6" strokeOpacity="0.35" />
                      </>
                    )}
                  </svg>
                  <span className={styles.frameCode}>{p.code}</span>
                </div>

                <figcaption className={styles.caption}>
                  <div className={styles.captionTop}>
                    <h3>{p.title}</h3>
                    <span>{p.year}</span>
                  </div>
                  <p>{p.summary[lang]}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* DÉMOS — INDEX ÉPURÉ */}
        <section id="c-demos" className={styles.band}>
          <div className={styles.bandHead}>
            <span className={styles.cap}>02 · {COPY.sections.demos.title[lang]}</span>
            <p className={styles.capMute}>{COPY.sections.demos.sub[lang]}</p>
          </div>
          <div className={styles.editorialList}>
            {DEMOS.map((d) => (
              <div key={d.id} className={styles.editorialRow}>
                <span className={styles.rowNum}>{d.code}</span>
                <h3 className={styles.rowTitle}>{d.title}</h3>
                <p className={styles.rowDesc}>{d.summary[lang]}</p>
                <span className={styles.rowMeta}>{d.runtime}</span>
              </div>
            ))}
          </div>
        </section>

        {/* NOTES — MONOGRAPHIE */}
        <section id="c-notes" className={styles.band}>
          <div className={styles.bandHead}>
            <span className={styles.cap}>03 · {COPY.sections.notes.title[lang]}</span>
            <p className={styles.capMute}>{COPY.sections.notes.sub[lang]}</p>
          </div>
          <div className={styles.editorialList}>
            {NOTES.map((n) => (
              <article key={n.id} className={styles.editorialRow}>
                <span className={styles.rowNum}>{n.date}</span>
                <h3 className={styles.rowTitle}>{n.title[lang]}</h3>
                <p className={styles.rowDesc}>{n.excerpt[lang]}</p>
                <span className={styles.rowMeta}>{n.readTime}</span>
              </article>
            ))}
          </div>
        </section>

        {/* NOW — DÉPÊCHE CALME */}
        <section id="c-now" className={styles.nowSection}>
          <span className={styles.cap}>04 · {COPY.sections.now.title[lang]} — {COPY.sections.now.updated[lang]}</span>
          <p className={styles.nowQuote}>{COPY.sections.now.lead[lang]}</p>
        </section>

        {/* SERVICES + ABOUT */}
        <section id="c-services" className={styles.band}>
          <div className={styles.bandHead}>
            <span className={styles.cap}>05 · {COPY.sections.services.title[lang]}</span>
            <p className={styles.capMute}>{COPY.sections.services.sub[lang]}</p>
          </div>
          <div className={styles.cols}>
            {SERVICES.map((s) => (
              <div key={s.code} className={styles.col}>
                <span className={styles.rowNum}>{s.code}</span>
                <h3>{s.title[lang]}</h3>
                <p>{s.detail[lang]}</p>
                <span className={styles.rowMeta}>{s.deliverable[lang]}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="c-about" className={styles.band}>
          <div className={styles.aboutWrap}>
            <span className={styles.cap}>06 · {COPY.sections.about.title[lang]}</span>
            <p className={styles.aboutText}>{COPY.sections.about.body[lang]}</p>
          </div>
        </section>

        {/* CONTACT TYPOGRAPHIQUE */}
        <section id="c-contact" className={styles.contact}>
          <span className={styles.cap}>07 · {COPY.sections.contact.title[lang]}</span>
          <button type="button" className={styles.mail} onClick={copyMail}>
            contact@4rk.app
          </button>
          <p className={styles.capMute}>
            {copied ? COPY.sections.contact.copied[lang] : COPY.sections.contact.sub[lang]}
          </p>
        </section>
      </main>

      {/* Aperçu calme plein écran d'un projet */}
      {focused && (
        <div className={styles.modal} onClick={() => setFocused(null)} role="dialog" aria-modal="true">
          <div className={styles.modalInner} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalTop}>
              <span className={styles.cap}>
                {focused.code} · {focused.category[lang]} · {focused.year}
              </span>
              <button type="button" className={styles.modalClose} onClick={() => setFocused(null)}>
                {lang === "en" ? "Close" : "Fermer"}
              </button>
            </div>
            <h2>{focused.title}</h2>
            <p className={styles.modalLead}>{focused.summary[lang]}</p>
            <p className={styles.modalBody}>{focused.detail[lang]}</p>
            <div className={styles.modalTags}>
              {focused.stack.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
