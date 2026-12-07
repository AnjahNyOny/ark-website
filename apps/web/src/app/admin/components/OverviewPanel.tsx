"use client";

import type { AdminInitialData } from "../types";
import styles from "../admin.module.css";

export type AdminSectionId =
  | "overview"
  | "projects"
  | "demos"
  | "notes"
  | "now"
  | "services"
  | "global"
  | "socials";

interface Props {
  data: AdminInitialData;
  onNavigate: (tab: AdminSectionId) => void;
}

export function OverviewPanel({ data, onNavigate }: Props) {
  const liveProjects = data.projects.filter((p) => p.status === "live" || p.status === "building").length;
  const liveDemos = data.demos.filter((d) => d.status === "live" || d.status === "building").length;
  const liveNotes = data.notes.filter((n) => n.status === "live").length;
  const visibleNow = data.nowEntries.filter((e) => e.visible).length;
  const visibleServices = data.services.filter((s) => s.visible).length;
  const visibleSocials = data.socialLinks.filter((s) => s.visible).length;

  return (
    <div>
      <div className={styles.panelHead}>
        <div>
          <span className={styles.kicker}>00 · Vue d&apos;ensemble</span>
          <h1 className={styles.panelTitle}>Atelier 4rk.app</h1>
          <p className={styles.panelSub}>
            Chaque sauvegarde écrit dans Neon Postgres et révalide immédiatement le site bilingue EN / FR.
          </p>
        </div>
      </div>

      <div className={styles.statGrid}>
        <button type="button" className={styles.statCard} onClick={() => onNavigate("projects")}>
          <span className={styles.kicker}>01 · Projets</span>
          <span className={styles.statVal}>{data.projects.length}</span>
          <span className={styles.statDesc}>{liveProjects} visibles en ligne</span>
        </button>

        <button type="button" className={styles.statCard} onClick={() => onNavigate("demos")}>
          <span className={styles.kicker}>02 · Démos</span>
          <span className={styles.statVal}>{data.demos.length}</span>
          <span className={styles.statDesc}>{liveDemos} actives</span>
        </button>

        <button type="button" className={styles.statCard} onClick={() => onNavigate("notes")}>
          <span className={styles.kicker}>03 · Notes</span>
          <span className={styles.statVal}>{data.notes.length}</span>
          <span className={styles.statDesc}>{liveNotes} publiées</span>
        </button>

        <button type="button" className={styles.statCard} onClick={() => onNavigate("now")}>
          <span className={styles.kicker}>04 · Now</span>
          <span className={styles.statVal}>{data.nowEntries.length}</span>
          <span className={styles.statDesc}>{visibleNow} entrées affichées</span>
        </button>

        <button type="button" className={styles.statCard} onClick={() => onNavigate("services")}>
          <span className={styles.kicker}>05 · Services</span>
          <span className={styles.statVal}>{data.services.length}</span>
          <span className={styles.statDesc}>{visibleServices} offres actives</span>
        </button>

        <button type="button" className={styles.statCard} onClick={() => onNavigate("global")}>
          <span className={styles.kicker}>06 · Textes &amp; Pages</span>
          <span className={styles.statVal}>EN/FR</span>
          <span className={styles.statDesc}>Hero, Manifeste, About, Contact</span>
        </button>

        <button type="button" className={styles.statCard} onClick={() => onNavigate("socials")}>
          <span className={styles.kicker}>07 · Réseaux</span>
          <span className={styles.statVal}>{data.socialLinks.length}</span>
          <span className={styles.statDesc}>{visibleSocials} icônes actives</span>
        </button>
      </div>
    </div>
  );
}
