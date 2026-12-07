"use client";

import { useCallback, useEffect, useState } from "react";
import { ArkSymbol } from "@ark/ui";
import { logoutAction } from "../actions";
import type { AdminInitialData } from "../types";
import styles from "../admin.module.css";
import { DemosPanel } from "./DemosPanel";
import { GlobalCopyPanel } from "./GlobalCopyPanel";
import { NotesPanel } from "./NotesPanel";
import { NowPanel } from "./NowPanel";
import { OverviewPanel, type AdminSectionId } from "./OverviewPanel";
import { ProjectsPanel } from "./ProjectsPanel";
import { ServicesPanel } from "./ServicesPanel";
import { SocialsPanel } from "./SocialsPanel";

interface Props {
  initialData: AdminInitialData;
}

export function AdminShell({ initialData }: Props) {
  const [data, setData] = useState<AdminInitialData>(initialData);
  const [tab, setTab] = useState<AdminSectionId>("overview");
  const [toast, setToast] = useState<{ msg: string; isError?: boolean } | null>(null);

  const notify = useCallback((msg: string, isError?: boolean) => {
    setToast({ msg, isError });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3400);
    return () => clearTimeout(t);
  }, [toast]);

  const navItems: { id: AdminSectionId; num: string; label: string; count?: number }[] = [
    { id: "overview", num: "00", label: "Vue d'ensemble" },
    { id: "projects", num: "01", label: "Projets", count: data.projects.length },
    { id: "demos", num: "02", label: "Démos", count: data.demos.length },
    { id: "notes", num: "03", label: "Notes", count: data.notes.length },
    { id: "now", num: "04", label: "Now", count: data.nowEntries.length },
    { id: "services", num: "05", label: "Services", count: data.services.length },
    { id: "global", num: "06", label: "Textes & Pages" },
    { id: "socials", num: "07", label: "Réseaux", count: data.socialLinks.length },
  ];

  return (
    <div className={styles.shell}>
      <header className={styles.topbar}>
        <div className={styles.brandCluster}>
          <span className={styles.brandMark} aria-label="Ark">
            <ArkSymbol height={20} />
          </span>
          <span className={styles.brandMeta}>STUDIO // ADMIN</span>
          <span className={styles.livePill}>
            <span className={styles.redDot} aria-hidden="true" />
            LIVE · NEON
          </span>
        </div>

        <div className={styles.topActions}>
          <a href="/en" target="_blank" rel="noopener noreferrer" className={styles.ghostLink}>
            Site EN ↗
          </a>
          <a href="/fr" target="_blank" rel="noopener noreferrer" className={styles.ghostLink}>
            Site FR ↗
          </a>
          <form action={logoutAction}>
            <button type="submit" className={styles.ghostLink}>
              Déconnexion
            </button>
          </form>
        </div>
      </header>

      <div className={styles.bodyGrid}>
        <aside className={styles.sidebar} aria-label="Navigation du studio">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`${styles.navBtn} ${tab === item.id ? styles.navBtnActive : ""}`}
              onClick={() => setTab(item.id)}
            >
              <span className={styles.navLeft}>
                <span className={styles.navNum}>{item.num}</span>
                <span>{item.label}</span>
              </span>
              {typeof item.count === "number" && <span className={styles.navCount}>{item.count}</span>}
            </button>
          ))}

          <div className={styles.sidebarFoot}>{data.adminEmail}</div>
        </aside>

        <main className={styles.main}>
          {tab === "overview" && <OverviewPanel data={data} onNavigate={setTab} />}

          {tab === "projects" && (
            <ProjectsPanel
              projects={data.projects}
              onProjectsChange={(projects) => setData((prev) => ({ ...prev, projects }))}
              onNotify={notify}
            />
          )}

          {tab === "demos" && (
            <DemosPanel
              demos={data.demos}
              projects={data.projects}
              onDemosChange={(demos) => setData((prev) => ({ ...prev, demos }))}
              onNotify={notify}
            />
          )}

          {tab === "notes" && (
            <NotesPanel
              notes={data.notes}
              onNotesChange={(notes) => setData((prev) => ({ ...prev, notes }))}
              onNotify={notify}
            />
          )}

          {tab === "now" && (
            <NowPanel
              entries={data.nowEntries}
              settings={data.siteSettings}
              onEntriesChange={(nowEntries) => setData((prev) => ({ ...prev, nowEntries }))}
              onSettingsChange={(siteSettings) => setData((prev) => ({ ...prev, siteSettings }))}
              onNotify={notify}
            />
          )}

          {tab === "services" && (
            <ServicesPanel
              services={data.services}
              settings={data.siteSettings}
              onServicesChange={(services) => setData((prev) => ({ ...prev, services }))}
              onSettingsChange={(siteSettings) => setData((prev) => ({ ...prev, siteSettings }))}
              onNotify={notify}
            />
          )}

          {tab === "global" && (
            <GlobalCopyPanel
              settings={data.siteSettings}
              onSettingsChange={(siteSettings) => setData((prev) => ({ ...prev, siteSettings }))}
              onNotify={notify}
            />
          )}

          {tab === "socials" && (
            <SocialsPanel
              socials={data.socialLinks}
              settings={data.siteSettings}
              onSocialsChange={(socialLinks) => setData((prev) => ({ ...prev, socialLinks }))}
              onSettingsChange={(siteSettings) => setData((prev) => ({ ...prev, siteSettings }))}
              onNotify={notify}
            />
          )}
        </main>
      </div>

      {toast && (
        <div role="status" aria-live="polite" className={`${styles.toast} ${toast.isError ? styles.toastError : ""}`}>
          <span>{toast.isError ? "!" : "✓"}</span>
          <span>{toast.msg}</span>
        </div>
      )}
    </div>
  );
}
