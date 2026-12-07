"use client";

import { useEffect, useState } from "react";
import { Wordmark } from "@ark/ui";
import { COPY, DEMOS, NOTES, PROJECTS, SERVICES, type Lang, type NavId } from "../data";
import { ArchInstrument } from "./ArchInstrument";
import { KineticIconHeader } from "./KineticIconHeader";
import styles from "./page.module.css";

/**
 * Direction A — "Instrument"
 * Inspiration : Teenage Engineering (header 100 % icônes cinétiques, minimalisme matériel,
 * contrôles tactiles) + ADN Ark (arche sans clé de voûte, noir encre, sable, un seul rouge).
 */
export default function LabDirectionA() {
  const [lang, setLang] = useState<Lang>("en");
  const [activeNav, setActiveNav] = useState<NavId>("home");
  const [copied, setCopied] = useState(false);

  // Démo intégrée : petit séquenceur visuel 8 pas (sans dépendance)
  const [steps, setSteps] = useState<boolean[]>([true, false, false, true, false, true, false, false]);
  const [playhead, setPlayhead] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setPlayhead((p) => (p + 1) % 8), 260);
    return () => clearInterval(id);
  }, [playing]);

  const toggleStep = (idx: number) => {
    setSteps((prev) => prev.map((v, i) => (i === idx ? !v : v)));
  };

  const copyMail = async () => {
    try {
      await navigator.clipboard.writeText("contact@4rk.app");
    } catch {
      /* fallback silencieux */
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className={styles.shell}>
      <KineticIconHeader
        lang={lang}
        onToggleLang={() => setLang((l) => (l === "en" ? "fr" : "en"))}
        active={activeNav}
        onSelect={setActiveNav}
      />

      <main className={styles.main}>
        {/* 00 HERO — INSTRUMENT */}
        <section id="a-home" className={styles.hero}>
          <ArchInstrument lang={lang} />
          <div className={styles.heroOverlay}>
            <span className={styles.badge}>
              <i className={styles.redDot} aria-hidden="true" />
              {lang === "en" ? "STUDIO INSTRUMENT · 4RK.APP" : "INSTRUMENT ATELIER · 4RK.APP"}
            </span>
            <h1 className={styles.mark} aria-label="Ark">
              <Wordmark />
            </h1>
            <p className={styles.tagline}>{COPY.tagline[lang]}</p>
            <p className={styles.subline}>{COPY.subline[lang]}</p>
          </div>
        </section>

        {/* 01 PROJECTS — MODULAR RACK */}
        <section id="a-projects" className={styles.section}>
          <div className={styles.sectionHead}>
            <div>
              <span className={styles.kicker}>01 / {lang === "en" ? "PROJECTS" : "PROJETS"}</span>
              <h2>{COPY.sections.projects.title[lang]}</h2>
            </div>
            <p className={styles.sectionSub}>{COPY.sections.projects.sub[lang]}</p>
          </div>

          <div className={styles.rack}>
            {PROJECTS.map((p) => (
              <article key={p.id} className={styles.module}>
                <div className={styles.moduleTop}>
                  <span className={styles.code}>{p.code}</span>
                  <span className={styles.cat}>{p.category[lang]}</span>
                  <span className={styles.year}>{p.year}</span>
                </div>

                {/* Spécimen visuel géométrique interactif */}
                <div className={styles.specimen} data-vis={p.visual}>
                  {p.visual === "keystone" && (
                    <svg viewBox="0 0 180 90" aria-hidden="true">
                      <path d="M40 85V45A50 50 0 0 1 86 -5" />
                      <path d="M140 85V45A50 50 0 0 0 94 -5" />
                      <path d="M58 85V48A32 32 0 0 1 86 16" className={styles.specSand} />
                      <path d="M122 85V48A32 32 0 0 0 94 16" className={styles.specSand} />
                      <line x1="90" y1="8" x2="90" y2="85" strokeDasharray="2 4" />
                    </svg>
                  )}
                  {p.visual === "wave" && (
                    <svg viewBox="0 0 180 90" aria-hidden="true">
                      <path d="M10 45Q35 12 60 45T110 45T160 45" className={styles.specSand} />
                      <path d="M10 45Q35 72 60 45T110 45T160 45" />
                      <line x1="10" y1="45" x2="170" y2="45" strokeOpacity="0.2" />
                    </svg>
                  )}
                  {p.visual === "lattice" && (
                    <svg viewBox="0 0 180 90" aria-hidden="true">
                      {[24, 52, 80, 108, 136, 156].map((x, i) => (
                        <line
                          key={x}
                          x1={x}
                          y1={20 + (i % 3) * 10}
                          x2={x}
                          y2={74}
                          className={i === 3 ? styles.specSand : undefined}
                        />
                      ))}
                      <line x1="20" y1="74" x2="160" y2="74" strokeOpacity="0.25" />
                    </svg>
                  )}
                  {p.visual === "orbit" && (
                    <svg viewBox="0 0 180 90" aria-hidden="true">
                      <circle cx="90" cy="45" r="30" />
                      <circle cx="90" cy="45" r="16" className={styles.specSand} />
                      <line x1="40" y1="45" x2="140" y2="45" strokeDasharray="2 5" />
                    </svg>
                  )}
                </div>

                <h3 className={styles.moduleTitle}>{p.title}</h3>
                <p className={styles.moduleDesc}>{p.summary[lang]}</p>

                <div className={styles.moduleFoot}>
                  <div className={styles.tags}>
                    {p.stack.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                  <span className={styles.statusPill}>
                    {p.status === "building" ? COPY.statusBuilding[lang] : COPY.statusLive[lang]}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 02 DEMOS — LIVE WORKBENCH */}
        <section id="a-demos" className={styles.section}>
          <div className={styles.sectionHead}>
            <div>
              <span className={styles.kicker}>02 / {lang === "en" ? "DEMOS" : "DÉMOS"}</span>
              <h2>{COPY.sections.demos.title[lang]}</h2>
            </div>
            <p className={styles.sectionSub}>{COPY.sections.demos.sub[lang]}</p>
          </div>

          <div className={styles.demoLayout}>
            {/* Module démo tactile jouable directement dans la page */}
            <div className={styles.seqCard}>
              <div className={styles.seqHead}>
                <span className={styles.code}>LIVE · PAD—08</span>
                <button type="button" className={styles.seqBtn} onClick={() => setPlaying((p) => !p)}>
                  {playing ? (lang === "en" ? "PAUSE" : "PAUSE") : lang === "en" ? "RUN" : "LANCER"}
                </button>
              </div>
              <p className={styles.seqNote}>
                {lang === "en"
                  ? "Click pads to toggle pulse sequence. Embedded hardware rhythm prototype."
                  : "Clique les pas pour composer la séquence. Prototype matériel embarqué."}
              </p>
              <div className={styles.pads}>
                {steps.map((on, i) => (
                  <button
                    key={i}
                    type="button"
                    className={`${styles.pad} ${on ? styles.padOn : ""} ${playhead === i ? styles.padHit : ""}`}
                    onClick={() => toggleStep(i)}
                    aria-pressed={on}
                    aria-label={`Step ${i + 1}`}
                  >
                    <span>0{i + 1}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Index des autres démos (embedded + external containers) */}
            <div className={styles.demoList}>
              {DEMOS.map((d) => (
                <div key={d.id} className={styles.demoRow}>
                  <span className={styles.code}>{d.code}</span>
                  <div>
                    <h3>{d.title}</h3>
                    <p>{d.summary[lang]}</p>
                  </div>
                  <span className={styles.runtime}>{d.runtime}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 03 NOTES & 04 NOW — SPEC GRID */}
        <section id="a-notes" className={styles.section}>
          <div className={styles.dualGrid}>
            <div>
              <span className={styles.kicker}>03 / {lang === "en" ? "NOTES" : "NOTES"}</span>
              <h2>{COPY.sections.notes.title[lang]}</h2>
              <ul className={styles.noteList}>
                {NOTES.map((n) => (
                  <li key={n.id}>
                    <span className={styles.code}>{n.date}</span>
                    <div>
                      <h3>{n.title[lang]}</h3>
                      <p>{n.excerpt[lang]}</p>
                    </div>
                    <span className={styles.readTime}>{n.readTime}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div id="a-now" className={styles.nowBox}>
              <span className={styles.kicker}>04 / {lang === "en" ? "NOW" : "MAINTENANT"}</span>
              <h2>{COPY.sections.now.title[lang]}</h2>
              <p className={styles.nowLead}>{COPY.sections.now.lead[lang]}</p>
              <span className={styles.nowStamp}>{COPY.sections.now.updated[lang]}</span>
            </div>
          </div>
        </section>

        {/* 05 SERVICES & 06 ABOUT */}
        <section id="a-services" className={styles.section}>
          <div className={styles.sectionHead}>
            <div>
              <span className={styles.kicker}>05 / {lang === "en" ? "SERVICES" : "SERVICES"}</span>
              <h2>{COPY.sections.services.title[lang]}</h2>
            </div>
            <p className={styles.sectionSub}>{COPY.sections.services.sub[lang]}</p>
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

        <section id="a-about" className={styles.section}>
          <div className={styles.aboutBand}>
            <span className={styles.kicker}>06 / {lang === "en" ? "ABOUT" : "À PROPOS"}</span>
            <p className={styles.aboutBody}>{COPY.sections.about.body[lang]}</p>
          </div>
        </section>

        {/* 07 CONTACT — TELEGRAPH */}
        <section id="a-contact" className={styles.contact}>
          <span className={styles.kicker}>07 / {lang === "en" ? "CONTACT" : "CONTACT"}</span>
          <button type="button" className={styles.mailBtn} onClick={copyMail}>
            <span>contact@4rk.app</span>
            <span className={styles.mailHint}>
              {copied ? COPY.sections.contact.copied[lang] : COPY.sections.contact.copyHint[lang]}
            </span>
          </button>
          <p className={styles.sectionSub}>{COPY.sections.contact.sub[lang]}</p>
        </section>
      </main>
    </div>
  );
}
