"use client";

import { useState, useTransition } from "react";
import { AppMark } from "@/components/AppMarks";
import { APP_MARK_IDS, type AppMarkId } from "@/lib/i18n";
import { deleteDemoAction, reorderDemosAction, saveDemoAction } from "../actions";
import type { AdminDemo, AdminProject, ContentStatus, DemoKind } from "../types";
import styles from "../admin.module.css";
import { SvgIconEditor } from "./SvgIconEditor";

interface Props {
  demos: AdminDemo[];
  projects: AdminProject[];
  onDemosChange: (next: AdminDemo[]) => void;
  onNotify: (msg: string, isError?: boolean) => void;
}

function emptyDemo(sortOrder: number): Omit<AdminDemo, "id"> & { id?: string } {
  return {
    slug: "",
    title: "",
    mark: "madapoly",
    iconSvg: null,
    runtime: "",
    summaryEn: "",
    summaryFr: "",
    kind: "external",
    url: null,
    stack: [],
    projectId: null,
    status: "live",
    sortOrder,
  };
}

export function DemosPanel({ demos, projects, onDemosChange, onNotify }: Props) {
  const [selectedId, setSelectedId] = useState<string | "new">(demos[0]?.id ?? "new");
  const [draft, setDraft] = useState<Omit<AdminDemo, "id"> & { id?: string }>(
    demos[0] ? { ...demos[0] } : emptyDemo(demos.length + 1),
  );
  const [stackText, setStackText] = useState((demos[0]?.stack ?? []).join(", "));
  const [pending, startTransition] = useTransition();

  const selectDemo = (d: AdminDemo) => {
    setSelectedId(d.id);
    setDraft({ ...d });
    setStackText(d.stack.join(", "));
  };

  const startNew = () => {
    setSelectedId("new");
    setDraft(emptyDemo(demos.length + 1));
    setStackText("");
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(async () => {
      const stack = stackText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      const res = await saveDemoAction({ ...draft, stack });
      if (!res.ok || !res.data) {
        onNotify(res.ok ? "Erreur inconnue" : res.error, true);
        return;
      }
      const saved = res.data;
      const exists = demos.some((d) => d.id === saved.id);
      const next = exists ? demos.map((d) => (d.id === saved.id ? saved : d)) : [...demos, saved];
      next.sort((a, b) => a.sortOrder - b.sortOrder);
      onDemosChange(next);
      selectDemo(saved);
      onNotify(res.message ?? "Sauvegardé.");
    });
  };

  const handleDelete = () => {
    if (!draft.id) return;
    if (!window.confirm(`Supprimer définitivement la démo « ${draft.title} » ?`)) return;
    const idToDelete = draft.id;
    startTransition(async () => {
      const res = await deleteDemoAction(idToDelete);
      if (!res.ok) {
        onNotify(res.error, true);
        return;
      }
      const next = demos.filter((d) => d.id !== idToDelete);
      onDemosChange(next);
      if (next[0]) selectDemo(next[0]);
      else startNew();
      onNotify(res.message ?? "Supprimée.");
    });
  };

  const move = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= demos.length) return;
    const reordered = [...demos];
    const [moved] = reordered.splice(index, 1);
    if (!moved) return;
    reordered.splice(target, 0, moved);
    const updated = reordered.map((d, i) => ({ ...d, sortOrder: i + 1 }));
    onDemosChange(updated);
    if (draft.id) {
      const current = updated.find((d) => d.id === draft.id);
      if (current) setDraft((prev) => ({ ...prev, sortOrder: current.sortOrder }));
    }
    startTransition(async () => {
      const res = await reorderDemosAction(updated.map((d) => d.id));
      if (!res.ok) onNotify(res.error, true);
      else onNotify(res.message ?? "Ordre mis à jour.");
    });
  };

  return (
    <div>
      <div className={styles.panelHead}>
        <div>
          <span className={styles.kicker}>02 · Démos</span>
          <h1 className={styles.panelTitle}>Démos ({demos.length})</h1>
          <p className={styles.panelSub}>
            Applications autonomes ou intégrées affichées sur la page d&apos;accueil et sur /demos.
          </p>
        </div>
        <button type="button" className={styles.btnSecondary} onClick={startNew}>
          + Nouvelle démo
        </button>
      </div>

      <div className={styles.split}>
        <div className={styles.itemList}>
          {demos.map((d, idx) => (
            <div
              key={d.id}
              className={`${styles.itemRow} ${selectedId === d.id ? styles.itemRowActive : ""}`}
            >
              <button type="button" className={styles.itemSelect} onClick={() => selectDemo(d)}>
                <span className={styles.itemThumb}>
                  <AppMark
                    id={(APP_MARK_IDS.includes(d.mark as AppMarkId) ? d.mark : "madapoly") as AppMarkId}
                    customSvg={d.iconSvg}
                  />
                </span>
                <span className={styles.itemInfo}>
                  <span className={styles.itemTitle}>{d.title}</span>
                  <span className={styles.itemMeta}>
                    <span>D-{String(idx + 1).padStart(2, "0")}</span>
                    <span
                      className={`${styles.badge} ${
                        d.status === "live" || d.status === "building" ? styles.badgeLive : styles.badgeHidden
                      }`}
                    >
                      {d.status}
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
                  disabled={idx === demos.length - 1 || pending}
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
            {selectedId === "new" ? "Nouvelle démo" : `Éditer · ${draft.title || draft.slug}`}
          </h2>

          <div className={styles.grid2}>
            <label className={styles.field}>
              <span className={styles.label}>Titre</span>
              <input
                required
                value={draft.title}
                onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                className={styles.input}
                placeholder="Madapoly"
              />
            </label>
            <label className={styles.field}>
              <span className={styles.label}>Slug</span>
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
              <span className={styles.label}>Type</span>
              <select
                value={draft.kind}
                onChange={(e) => setDraft({ ...draft, kind: e.target.value as DemoKind })}
                className={styles.select}
              >
                <option value="external">external — Lien externe</option>
                <option value="embedded">embedded — Intégrée</option>
              </select>
            </label>
            <label className={styles.field}>
              <span className={styles.label}>Statut</span>
              <select
                value={draft.status}
                onChange={(e) => setDraft({ ...draft, status: e.target.value as ContentStatus })}
                className={styles.select}
              >
                <option value="live">live — Livré</option>
                <option value="building">building — En chantier</option>
                <option value="draft">draft — Brouillon</option>
                <option value="archived">archived — Archivé</option>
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

          <div className={styles.grid2}>
            <label className={styles.field}>
              <span className={styles.label}>Runtime / Sous-titre technique</span>
              <input
                value={draft.runtime}
                onChange={(e) => setDraft({ ...draft, runtime: e.target.value })}
                className={`${styles.input} ${styles.inputMono}`}
                placeholder="Godot · WebAssembly · Vercel"
              />
            </label>
            <label className={styles.field}>
              <span className={styles.label}>URL de la démo</span>
              <input
                value={draft.url ?? ""}
                onChange={(e) => setDraft({ ...draft, url: e.target.value || null })}
                className={`${styles.input} ${styles.inputMono}`}
                placeholder="https://..."
              />
            </label>
          </div>

          <SvgIconEditor
            key={`demo-svg-${selectedId}`}
            kind="app"
            presetValue={draft.mark}
            customSvg={draft.iconSvg ?? ""}
            onPresetChange={(mark) => setDraft({ ...draft, mark })}
            onCustomSvgChange={(svg) => setDraft({ ...draft, iconSvg: svg || null })}
          />

          <div className={styles.grid2}>
            <label className={styles.field}>
              <span className={styles.label}>
                <span>Description</span>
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
                <span>Description</span>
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
              <span className={styles.label}>Stack (virgules)</span>
              <input
                value={stackText}
                onChange={(e) => setStackText(e.target.value)}
                className={`${styles.input} ${styles.inputMono}`}
                placeholder="TypeScript, Multiplayer, Web"
              />
            </label>
            <label className={styles.field}>
              <span className={styles.label}>Projet lié (optionnel)</span>
              <select
                value={draft.projectId ?? ""}
                onChange={(e) => setDraft({ ...draft, projectId: e.target.value || null })}
                className={styles.select}
              >
                <option value="">Aucun</option>
                {projects.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.title}
                  </option>
                ))}
              </select>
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
            <button type="submit" disabled={pending} className={styles.btnPrimary}>
              {pending ? "Enregistrement…" : "Sauvegarder"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
