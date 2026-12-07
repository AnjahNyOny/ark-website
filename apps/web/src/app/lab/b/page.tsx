"use client";

import { useEffect, useState } from "react";
import { ArkSymbol, Wordmark } from "@ark/ui";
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
import { CraftDock } from "./CraftDock";
import { CraftExperiments } from "./CraftExperiments";
import styles from "./page.module.css";

const ALL_NAVS: NavId[] = ["home", "projects", "demos", "notes", "now", "services", "about", "contact"];

/**
 * Direction B — "Craft"
 * Inspiration : Rauno.me (micro-interactions tactiles, dock magnétique, palette ⌘K,
 * cartes bento à halo curseur, expériences manipulables dès l'ouverture).
 */
export default function LabDirectionB() {
  const [lang, setLang] = useState<Lang>("en");
  const [activeNav, setActiveNav] = useState<NavId>("home");
  const [cmdOpen, setCmdOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [hoveredNote, setHoveredNote] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  // Raccourci ⌘K / Ctrl+K + Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((o) => !o);
      } else if (e.key === "Escape") {
        setCmdOpen(false);
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const jumpTo = (id: NavId) => {
    setActiveNav(id);
    setCmdOpen(false);
    setQuery("");
    const el = document.getElementById(`b-${id}`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleCardMove = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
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

  const filteredNavs = ALL_NAVS.filter((id) =>
    NAV_LABELS[id][lang].toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <div className={styles.shell}>
      {/* Top strip minimaliste */}
      <header className={styles.top}>
        <button type="button" className={styles.brandBtn} onClick={() => jumpTo("home")} aria-label="Ark">
          <ArkSymbol height={22} />
          <span className={styles.brandName}>ARK</span>
        </button>

        <div className={styles.topRight}>
          <button type="button" className={styles.cmdBtn} onClick={() => setCmdOpen(true)}>
            <span>{lang === "en" ? "Search or jump" : "Aller à…"}</span>
            <kbd>⌘K</kbd>
          </button>
          <button
            type="button"
            className={styles.langBtn}
            onClick={() => setLang((l) => (l === "en" ? "fr" : "en"))}
          >
            {lang.toUpperCase()}
          </button>
        </div>
      </header>

      <main className={styles.wrap}>
        {/* HERO + EXPÉRIENCES INTERACTIVES */}
        <section id="b-home" className={styles.hero}>
          <div className={styles.heroLead}>
            <div className={styles.heroMark}>
              <Wordmark height={34} />
            </div>
            <h1 className={styles.heroTitle}>{COPY.tagline[lang]}</h1>
            <p className={styles.heroSub}>{COPY.subline[lang]}</p>
          </div>

          <CraftExperiments lang={lang} />
        </section>

        {/* BENTO PROJETS À HALO CURSEUR */}
        <section id="b-projects" className={styles.section}>
          <div className={styles.secHeader}>
            <h2>{COPY.sections.projects.title[lang]}</h2>
            <p>{COPY.sections.projects.sub[lang]}</p>
          </div>

          <div className={styles.bento}>
            {PROJECTS.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                className={`${styles.card} ${idx === 0 || idx === 3 ? styles.cardWide : ""}`}
                onMouseMove={handleCardMove}
                onClick={() => setSelectedProject(p)}
              >
                <div className={styles.cardMeta}>
                  <span>{p.code}</span>
                  <span>{p.category[lang]}</span>
                  <span className={styles.cardYear}>{p.year}</span>
                </div>
                <h3>{p.title}</h3>
                <p>{p.summary[lang]}</p>
                <div className={styles.cardFoot}>
                  <div className={styles.pills}>
                    {p.stack.map((s) => (
                      <span key={s}>{s}</span>
                    ))}
                  </div>
                  <span className={styles.inspectHint}>
                    {lang === "en" ? "Inspect ↗" : "Ouvrir ↗"}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* DÉMOS */}
        <section id="b-demos" className={styles.section}>
          <div className={styles.secHeader}>
            <h2>{COPY.sections.demos.title[lang]}</h2>
            <p>{COPY.sections.demos.sub[lang]}</p>
          </div>

          <div className={styles.demoGrid}>
            {DEMOS.map((d) => (
              <div key={d.id} className={styles.demoCard} onMouseMove={handleCardMove}>
                <div className={styles.cardMeta}>
                  <span>{d.code}</span>
                  <span>{d.runtime}</span>
                </div>
                <h3>{d.title}</h3>
                <p>{d.summary[lang]}</p>
              </div>
            ))}
          </div>
        </section>

        {/* NOTES AVEC SURBRILLANCE GLISSANTE + NOW */}
        <section id="b-notes" className={styles.section}>
          <div className={styles.split}>
            <div>
              <div className={styles.secHeader}>
                <h2>{COPY.sections.notes.title[lang]}</h2>
                <p>{COPY.sections.notes.sub[lang]}</p>
              </div>
              <div className={styles.noteRows} onMouseLeave={() => setHoveredNote(null)}>
                {NOTES.map((n, i) => (
                  <article
                    key={n.id}
                    className={`${styles.noteRow} ${hoveredNote === i ? styles.noteHot : ""}`}
                    onMouseEnter={() => setHoveredNote(i)}
                  >
                    <span className={styles.mono}>{n.date}</span>
                    <div>
                      <h3>{n.title[lang]}</h3>
                      <p>{n.excerpt[lang]}</p>
                    </div>
                    <span className={styles.mono}>{n.readTime}</span>
                  </article>
                ))}
              </div>
            </div>

            <aside id="b-now" className={styles.nowPanel} onMouseMove={handleCardMove}>
              <span className={styles.mono}>NOW · {COPY.sections.now.updated[lang]}</span>
              <h3>{COPY.sections.now.title[lang]}</h3>
              <p>{COPY.sections.now.lead[lang]}</p>
            </aside>
          </div>
        </section>

        {/* SERVICES + ABOUT */}
        <section id="b-services" className={styles.section}>
          <div className={styles.secHeader}>
            <h2>{COPY.sections.services.title[lang]}</h2>
            <p>{COPY.sections.services.sub[lang]}</p>
          </div>
          <div className={styles.servGrid}>
            {SERVICES.map((s) => (
              <div key={s.code} className={styles.servCard} onMouseMove={handleCardMove}>
                <span className={styles.mono}>{s.code}</span>
                <h3>{s.title[lang]}</h3>
                <p>{s.detail[lang]}</p>
                <span className={styles.deliv}>{s.deliverable[lang]}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="b-about" className={styles.section}>
          <div className={styles.aboutRow}>
            <span className={styles.mono}>{COPY.sections.about.title[lang]}</span>
            <p>{COPY.sections.about.body[lang]}</p>
          </div>
        </section>

        {/* CONTACT */}
        <section id="b-contact" className={styles.contact}>
          <span className={styles.mono}>{COPY.sections.contact.title[lang]}</span>
          <button type="button" className={styles.mail} onClick={copyMail}>
            contact@4rk.app
            <span className={styles.copyBadge}>
              {copied ? COPY.sections.contact.copied[lang] : COPY.sections.contact.copyHint[lang]}
            </span>
          </button>
          <p className={styles.contactSub}>{COPY.sections.contact.sub[lang]}</p>
        </section>
      </main>

      {/* Dock magnétique flottant en bas */}
      <CraftDock
        lang={lang}
        active={activeNav}
        onSelect={setActiveNav}
        onOpenCmd={() => setCmdOpen(true)}
      />

      {/* Drawer rapide d'inspection d'un projet */}
      {selectedProject && (
        <div className={styles.overlay} onClick={() => setSelectedProject(null)} role="dialog" aria-modal="true">
          <div className={styles.sheet} onClick={(e) => e.stopPropagation()}>
            <div className={styles.sheetHead}>
              <span className={styles.mono}>
                {selectedProject.code} · {selectedProject.year}
              </span>
              <button type="button" className={styles.closeBtn} onClick={() => setSelectedProject(null)}>
                ESC
              </button>
            </div>
            <h3>{selectedProject.title}</h3>
            <p className={styles.sheetSummary}>{selectedProject.summary[lang]}</p>
            <p className={styles.sheetDetail}>{selectedProject.detail[lang]}</p>
            <div className={styles.pills}>
              {selectedProject.stack.map((s) => (
                <span key={s}>{s}</span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Palette de commandes ⌘K */}
      {cmdOpen && (
        <div className={styles.overlay} onClick={() => setCmdOpen(false)} role="dialog" aria-modal="true">
          <div className={styles.cmdBox} onClick={(e) => e.stopPropagation()}>
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={lang === "en" ? "Jump to section..." : "Aller à une section…"}
              className={styles.cmdInput}
            />
            <div className={styles.cmdList}>
              {filteredNavs.map((id) => (
                <button key={id} type="button" className={styles.cmdItem} onClick={() => jumpTo(id)}>
                  <span>{NAV_LABELS[id][lang]}</span>
                  <span className={styles.mono}>↵</span>
                </button>
              ))}
              <button
                type="button"
                className={styles.cmdItem}
                onClick={() => {
                  setLang((l) => (l === "en" ? "fr" : "en"));
                  setCmdOpen(false);
                }}
              >
                <span>{lang === "en" ? "Switch language to Français" : "Passer la langue en English"}</span>
                <span className={styles.mono}>{lang === "en" ? "FR" : "EN"}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
