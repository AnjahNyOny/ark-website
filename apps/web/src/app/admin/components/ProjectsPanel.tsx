"use client";

import { useState, useTransition } from "react";
import { AppMark } from "@/components/AppMarks";
import { APP_MARK_IDS, type AppMarkId } from "@/lib/i18n";
import {
  deleteProjectAction,
  reorderProjectsAction,
  saveProjectAction,
} from "../actions";
import type { AdminProject, ContentStatus } from "../types";
import styles from "../admin.module.css";
import { SvgIconEditor } from "./SvgIconEditor";

interface Props {
  projects: AdminProject[];
  onProjectsChange: (next: AdminProject[]) => void;
  onNotify: (msg: string, isError?: boolean) => void;
}

function emptyProject(sortOrder: number): Omit<AdminProject, "id"> & { id?: string } {
  return {
    slug: "",
    title: "",
    year: String(new Date().getFullYear()),
    mark: "alarobia",
    iconSvg: null,
    categoryEn: "",
    categoryFr: "",
    summaryEn: "",
    summaryFr: "",
    ideaEn: "",
    ideaFr: "",
    craftEn: "",
    craftFr: "",
    stack: [],
    status: "draft",
    coverUrl: null,
    repoUrl: null,
    liveUrl: null,
    featured: false,
    sortOrder,
  };
}

export function ProjectsPanel({ projects, onProjectsChange, onNotify }: Props) {
  const [selectedId, setSelectedId] = useState<string | "new">(projects[0]?.id ?? "new");
  const [draft, setDraft] = useState<Omit<AdminProject, "id"> & { id?: string }>(
    projects[0] ? { ...projects[0] } : emptyProject(projects.length + 1),
  );
  const [stackText, setStackText] = useState((projects[0]?.stack ?? []).join(", "));
  const [pending, startTransition] = useTransition();

  const selectProject = (p: AdminProject) => {
    setSelectedId(p.id);
    setDraft({ ...p });
    setStackText(p.stack.join(", "));
  };

  const startNew = () => {
    setSelectedId("new");
    setDraft(emptyProject(projects.length + 1));
    setStackText("");
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(async () => {
      const stack = stackText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      const res = await saveProjectAction({ ...draft, stack });
      if (!res.ok || !res.data) {
        onNotify(res.ok ? "Erreur inconnue" : res.error, true);
        return;
      }
      const saved = res.data;
      const exists = projects.some((p) => p.id === saved.id);
      const next = exists
        ? projects.map((p) => (p.id === saved.id ? saved : p))
        : [...projects, saved];
      next.sort((a, b) => a.sortOrder - b.sortOrder);
      onProjectsChange(next);
      selectProject(saved);
      onNotify(res.message ?? "Sauvegardé.");
    });
  };

  const handleDelete = () => {
    if (!draft.id) return;
    if (!window.confirm(`Supprimer définitivement le projet « ${draft.title} » ?`)) return;
    const idToDelete = draft.id;
    startTransition(async () => {
      const res = await deleteProjectAction(idToDelete);
      if (!res.ok) {
        onNotify(res.error, true);
        return;
      }
      const next = projects.filter((p) => p.id !== idToDelete);
      onProjectsChange(next);
      if (next[0]) selectProject(next[0]);
      else startNew();
      onNotify(res.message ?? "Supprimé.");
    });
  };

  const move = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= projects.length) return;
    const reordered = [...projects];
    const [moved] = reordered.splice(index, 1);
    if (!moved) return;
    reordered.splice(target, 0, moved);
    const updated = reordered.map((p, i) => ({ ...p, sortOrder: i + 1 }));
    onProjectsChange(updated);
    if (draft.id) {
      const current = updated.find((p) => p.id === draft.id);
      if (current) setDraft((prev) => ({ ...prev, sortOrder: current.sortOrder }));
    }
    startTransition(async () => {
      const res = await reorderProjectsAction(updated.map((p) => p.id));
      if (!res.ok) onNotify(res.error, true);
      else onNotify(res.message ?? "Ordre mis à jour.");
    });
  };

  return (
    <div>
      <div className={styles.panelHead}>
        <div>
          <span className={styles.kicker}>01 · Projets</span>
          <h1 className={styles.panelTitle}>Projets ({projects.length})</h1>
          <p className={styles.panelSub}>
            Les projets au statut <strong>live</strong> ou <strong>building</strong> s&apos;affichent immédiatement sur le site.
          </p>
        </div>
        <button type="button" className={styles.btnSecondary} onClick={startNew}>
          + Nouveau projet
        </button>
      </div>

      <div className={styles.split}>
        <div className={styles.itemList}>
          {projects.map((p, idx) => (
            <div
              key={p.id}
              className={`${styles.itemRow} ${selectedId === p.id ? styles.itemRowActive : ""}`}
            >
              <button type="button" className={styles.itemSelect} onClick={() => selectProject(p)}>
                <span className={styles.itemThumb}>
                  <AppMark
                    id={(APP_MARK_IDS.includes(p.mark as AppMarkId) ? p.mark : "alarobia") as AppMarkId}
                    customSvg={p.iconSvg}
                  />
                </span>
                <span className={styles.itemInfo}>
                  <span className={styles.itemTitle}>{p.title}</span>
                  <span className={styles.itemMeta}>
                    <span>{String(idx + 1).padStart(2, "0")}</span>
                    <span
                      className={`${styles.badge} ${
                        p.status === "live" || p.status === "building" ? styles.badgeLive : styles.badgeHidden
                      }`}
                    >
                      {p.status}
                    </span>
                  </span>
                </span>
              </button>
              <div className={styles.orderBtns}>
                <button
                  type="button"
                  className={styles.miniBtn}
                  disabled={idx === 0 || pending}
                  onClick={() => move(idx, -1)}
                  aria-label="Monter"
                >
                  ↑
                </button>
                <button
                  type="button"
                  className={styles.miniBtn}
                  disabled={idx === projects.length - 1 || pending}
                  onClick={() => move(idx, 1)}
                  aria-label="Descendre"
                >
                  ↓
                </button>
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={handleSave} className={styles.card}>
          <h2 className={styles.cardSectionTitle}>
            {selectedId === "new" ? "Nouveau projet" : `Éditer · ${draft.title || draft.slug}`}
          </h2>

          <div className={styles.grid2}>
            <label className={styles.field}>
              <span className={styles.label}>Titre</span>
              <input
                required
                value={draft.title}
                onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                className={styles.input}
                placeholder="Alarobia"
              />
            </label>
            <label className={styles.field}>
              <span className={styles.label}>Slug (URL)</span>
              <input
                value={draft.slug}
                onChange={(e) => setDraft({ ...draft, slug: e.target.value })}
                className={`${styles.input} ${styles.inputMono}`}
                placeholder="auto-généré si vide"
              />
            </label>
          </div>

          <div className={styles.grid3}>
            <label className={styles.field}>
              <span className={styles.label}>Année</span>
              <input
                value={draft.year}
                onChange={(e) => setDraft({ ...draft, year: e.target.value })}
                className={`${styles.input} ${styles.inputMono}`}
              />
            </label>
            <label className={styles.field}>
              <span className={styles.label}>Statut</span>
              <select
                value={draft.status}
                onChange={(e) => setDraft({ ...draft, status: e.target.value as ContentStatus })}
                className={styles.select}
              >
                <option value="live">live — Livré (public)</option>
                <option value="building">building — En chantier (public)</option>
                <option value="draft">draft — Brouillon (masqué)</option>
                <option value="archived">archived — Archivé (masqué)</option>
              </select>
            </label>
            <label className={styles.field}>
              <span className={styles.label}>Ordre</span>
              <input
                type="number"
                value={draft.sortOrder}
                onChange={(e) => setDraft({ ...draft, sortOrder: Number(e.target.value) })}
                className={`${styles.input} ${styles.inputMono}`}
              />
            </label>
          </div>

          <label className={styles.checkRow}>
            <input
              type="checkbox"
              checked={draft.featured}
              onChange={(e) => setDraft({ ...draft, featured: e.target.checked })}
            />
            <span>Mis en avant (featured)</span>
          </label>

          <SvgIconEditor
            key={`proj-svg-${selectedId}`}
            kind="app"
            presetValue={draft.mark}
            customSvg={draft.iconSvg ?? ""}
            onPresetChange={(mark) => setDraft({ ...draft, mark })}
            onCustomSvgChange={(svg) => setDraft({ ...draft, iconSvg: svg || null })}
          />

          <div className={styles.grid2}>
            <label className={styles.field}>
              <span className={styles.label}>
                <span>Catégorie</span>
                <span className={styles.langTag}>EN</span>
              </span>
              <input
                value={draft.categoryEn}
                onChange={(e) => setDraft({ ...draft, categoryEn: e.target.value })}
                className={styles.input}
                placeholder="E-Commerce · 3D"
              />
            </label>
            <label className={styles.field}>
              <span className={styles.label}>
                <span>Catégorie</span>
                <span className={styles.langTag}>FR</span>
              </span>
              <input
                value={draft.categoryFr}
                onChange={(e) => setDraft({ ...draft, categoryFr: e.target.value })}
                className={styles.input}
                placeholder="Boutique en ligne · 3D"
              />
            </label>
          </div>

          <div className={styles.grid2}>
            <label className={styles.field}>
              <span className={styles.label}>
                <span>Résumé</span>
                <span className={styles.langTag}>EN</span>
              </span>
              <textarea
                value={draft.summaryEn}
                onChange={(e) => setDraft({ ...draft, summaryEn: e.target.value })}
                className={styles.textarea}
                rows={3}
              />
            </label>
            <label className={styles.field}>
              <span className={styles.label}>
                <span>Résumé</span>
                <span className={styles.langTag}>FR</span>
              </span>
              <textarea
                value={draft.summaryFr}
                onChange={(e) => setDraft({ ...draft, summaryFr: e.target.value })}
                className={styles.textarea}
                rows={3}
              />
            </label>
          </div>

          <div className={styles.grid2}>
            <label className={styles.field}>
              <span className={styles.label}>
                <span>L&apos;idée (The idea)</span>
                <span className={styles.langTag}>EN</span>
              </span>
              <textarea
                value={draft.ideaEn}
                onChange={(e) => setDraft({ ...draft, ideaEn: e.target.value })}
                className={styles.textarea}
                rows={4}
              />
            </label>
            <label className={styles.field}>
              <span className={styles.label}>
                <span>L&apos;idée</span>
                <span className={styles.langTag}>FR</span>
              </span>
              <textarea
                value={draft.ideaFr}
                onChange={(e) => setDraft({ ...draft, ideaFr: e.target.value })}
                className={styles.textarea}
                rows={4}
              />
            </label>
          </div>

          <div className={styles.grid2}>
            <label className={styles.field}>
              <span className={styles.label}>
                <span>How it holds</span>
                <span className={styles.langTag}>EN</span>
              </span>
              <textarea
                value={draft.craftEn}
                onChange={(e) => setDraft({ ...draft, craftEn: e.target.value })}
                className={styles.textarea}
                rows={4}
              />
            </label>
            <label className={styles.field}>
              <span className={styles.label}>
                <span>Comment ça tient</span>
                <span className={styles.langTag}>FR</span>
              </span>
              <textarea
                value={draft.craftFr}
                onChange={(e) => setDraft({ ...draft, craftFr: e.target.value })}
                className={styles.textarea}
                rows={4}
              />
            </label>
          </div>

          <label className={styles.field}>
            <span className={styles.label}>Stack (séparée par des virgules)</span>
            <input
              value={stackText}
              onChange={(e) => setStackText(e.target.value)}
              className={`${styles.input} ${styles.inputMono}`}
              placeholder="Next.js, TypeScript, Drizzle, Postgres"
            />
          </label>

          <div className={styles.grid2}>
            <label className={styles.field}>
              <span className={styles.label}>Lien en ligne (liveUrl)</span>
              <input
                value={draft.liveUrl ?? ""}
                onChange={(e) => setDraft({ ...draft, liveUrl: e.target.value || null })}
                className={`${styles.input} ${styles.inputMono}`}
                placeholder="https://..."
              />
            </label>
            <label className={styles.field}>
              <span className={styles.label}>Lien dépôt (repoUrl)</span>
              <input
                value={draft.repoUrl ?? ""}
                onChange={(e) => setDraft({ ...draft, repoUrl: e.target.value || null })}
                className={`${styles.input} ${styles.inputMono}`}
                placeholder="https://github.com/..."
              />
            </label>
          </div>

          <div className={styles.actionsBar}>
            <div>
              {draft.id && (
                <button type="button" className={styles.btnDanger} disabled={pending} onClick={handleDelete}>
                  Supprimer
                </button>
              )}
            </div>
            <div className={styles.btnGroup}>
              {draft.slug && (
                <a
                  href={`/en/projects/${draft.slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.ghostLink}
                >
                  Voir ↗
                </a>
              )}
              <button type="submit" disabled={pending} className={styles.btnPrimary}>
                {pending ? "Enregistrement…" : "Sauvegarder"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
