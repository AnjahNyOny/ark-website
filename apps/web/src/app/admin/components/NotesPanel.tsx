"use client";

import { useState, useTransition } from "react";
import { deleteNoteAction, reorderNotesAction, saveNoteAction } from "../actions";
import type { AdminNote, ContentStatus } from "../types";
import styles from "../admin.module.css";

interface Props {
  notes: AdminNote[];
  onNotesChange: (next: AdminNote[]) => void;
  onNotify: (msg: string, isError?: boolean) => void;
}

function emptyNote(sortOrder: number): Omit<AdminNote, "id"> & { id?: string } {
  const now = new Date();
  const dateLabel = `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, "0")}`;
  return {
    slug: "",
    dateLabel,
    readTime: "3 min",
    titleEn: "",
    titleFr: "",
    excerptEn: "",
    excerptFr: "",
    bodyEn: "",
    bodyFr: "",
    status: "live",
    sortOrder,
  };
}

export function NotesPanel({ notes, onNotesChange, onNotify }: Props) {
  const [selectedId, setSelectedId] = useState<string | "new">(notes[0]?.id ?? "new");
  const [draft, setDraft] = useState<Omit<AdminNote, "id"> & { id?: string }>(
    notes[0] ? { ...notes[0] } : emptyNote(notes.length + 1),
  );
  const [pending, startTransition] = useTransition();

  const selectNote = (n: AdminNote) => {
    setSelectedId(n.id);
    setDraft({ ...n });
  };

  const startNew = () => {
    setSelectedId("new");
    setDraft(emptyNote(notes.length + 1));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(async () => {
      const res = await saveNoteAction(draft);
      if (!res.ok || !res.data) {
        onNotify(res.ok ? "Erreur inconnue" : res.error, true);
        return;
      }
      const saved = res.data;
      const exists = notes.some((n) => n.id === saved.id);
      const next = exists ? notes.map((n) => (n.id === saved.id ? saved : n)) : [...notes, saved];
      next.sort((a, b) => a.sortOrder - b.sortOrder);
      onNotesChange(next);
      selectNote(saved);
      onNotify(res.message ?? "Sauvegardé.");
    });
  };

  const handleDelete = () => {
    if (!draft.id) return;
    if (!window.confirm(`Supprimer définitivement la note « ${draft.titleFr || draft.titleEn} » ?`)) return;
    const idToDelete = draft.id;
    startTransition(async () => {
      const res = await deleteNoteAction(idToDelete);
      if (!res.ok) {
        onNotify(res.error, true);
        return;
      }
      const next = notes.filter((n) => n.id !== idToDelete);
      onNotesChange(next);
      if (next[0]) selectNote(next[0]);
      else startNew();
      onNotify(res.message ?? "Supprimée.");
    });
  };

  const move = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= notes.length) return;
    const reordered = [...notes];
    const [moved] = reordered.splice(index, 1);
    if (!moved) return;
    reordered.splice(target, 0, moved);
    const updated = reordered.map((n, i) => ({ ...n, sortOrder: i + 1 }));
    onNotesChange(updated);
    if (draft.id) {
      const current = updated.find((n) => n.id === draft.id);
      if (current) setDraft((prev) => ({ ...prev, sortOrder: current.sortOrder }));
    }
    startTransition(async () => {
      const res = await reorderNotesAction(updated.map((n) => n.id));
      if (!res.ok) onNotify(res.error, true);
      else onNotify(res.message ?? "Ordre mis à jour.");
    });
  };

  return (
    <div>
      <div className={styles.panelHead}>
        <div>
          <span className={styles.kicker}>03 · Notes / Journal</span>
          <h1 className={styles.panelTitle}>Notes ({notes.length})</h1>
          <p className={styles.panelSub}>
            Séparez les paragraphes par une ligne vide. Seules les notes <strong>live</strong> apparaissent sur le site.
          </p>
        </div>
        <button type="button" className={styles.btnSecondary} onClick={startNew}>
          + Nouvelle note
        </button>
      </div>

      <div className={styles.split}>
        <div className={styles.itemList}>
          {notes.map((n, idx) => (
            <div
              key={n.id}
              className={`${styles.itemRow} ${selectedId === n.id ? styles.itemRowActive : ""}`}
            >
              <button type="button" className={styles.itemSelect} onClick={() => selectNote(n)}>
                <span className={styles.itemInfo}>
                  <span className={styles.itemTitle}>{n.titleFr || n.titleEn}</span>
                  <span className={styles.itemMeta}>
                    <span>{n.dateLabel}</span>
                    <span>{n.readTime}</span>
                    <span className={`${styles.badge} ${n.status === "live" ? styles.badgeLive : styles.badgeHidden}`}>
                      {n.status}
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
                  disabled={idx === notes.length - 1 || pending}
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
            {selectedId === "new" ? "Nouvelle note" : `Éditer · ${draft.slug}`}
          </h2>

          <div className={styles.grid3}>
            <label className={styles.field}>
              <span className={styles.label}>Slug</span>
              <input
                value={draft.slug}
                onChange={(e) => setDraft({ ...draft, slug: e.target.value })}
                className={`${styles.input} ${styles.inputMono}`}
                placeholder="auto-généré si vide"
              />
            </label>
            <label className={styles.field}>
              <span className={styles.label}>Date</span>
              <input
                value={draft.dateLabel}
                onChange={(e) => setDraft({ ...draft, dateLabel: e.target.value })}
                className={`${styles.input} ${styles.inputMono}`}
                placeholder="2026.12"
              />
            </label>
            <label className={styles.field}>
              <span className={styles.label}>Temps de lecture</span>
              <input
                value={draft.readTime}
                onChange={(e) => setDraft({ ...draft, readTime: e.target.value })}
                className={`${styles.input} ${styles.inputMono}`}
                placeholder="3 min"
              />
            </label>
          </div>

          <div className={styles.grid2}>
            <label className={styles.field}>
              <span className={styles.label}>Statut</span>
              <select
                value={draft.status}
                onChange={(e) => setDraft({ ...draft, status: e.target.value as ContentStatus })}
                className={styles.select}
              >
                <option value="live">live — Publiée</option>
                <option value="draft">draft — Brouillon (masquée)</option>
                <option value="archived">archived — Archivée (masquée)</option>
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
              <span className={styles.label}>
                <span>Titre</span>
                <span className={styles.langTag}>EN</span>
              </span>
              <input
                value={draft.titleEn}
                onChange={(e) => setDraft({ ...draft, titleEn: e.target.value })}
                className={styles.input}
              />
            </label>
            <label className={styles.field}>
              <span className={styles.label}>
                <span>Titre</span>
                <span className={styles.langTag}>FR</span>
              </span>
              <input
                value={draft.titleFr}
                onChange={(e) => setDraft({ ...draft, titleFr: e.target.value })}
                className={styles.input}
              />
            </label>
          </div>

          <div className={styles.grid2}>
            <label className={styles.field}>
              <span className={styles.label}>
                <span>Extrait</span>
                <span className={styles.langTag}>EN</span>
              </span>
              <textarea
                value={draft.excerptEn}
                onChange={(e) => setDraft({ ...draft, excerptEn: e.target.value })}
                className={styles.textarea}
                rows={3}
              />
            </label>
            <label className={styles.field}>
              <span className={styles.label}>
                <span>Extrait</span>
                <span className={styles.langTag}>FR</span>
              </span>
              <textarea
                value={draft.excerptFr}
                onChange={(e) => setDraft({ ...draft, excerptFr: e.target.value })}
                className={styles.textarea}
                rows={3}
              />
            </label>
          </div>

          <div className={styles.grid2}>
            <label className={styles.field}>
              <span className={styles.label}>
                <span>Contenu (paragraphes séparés par une ligne vide)</span>
                <span className={styles.langTag}>EN</span>
              </span>
              <textarea
                value={draft.bodyEn}
                onChange={(e) => setDraft({ ...draft, bodyEn: e.target.value })}
                className={styles.textarea}
                rows={9}
              />
            </label>
            <label className={styles.field}>
              <span className={styles.label}>
                <span>Contenu (paragraphes séparés par une ligne vide)</span>
                <span className={styles.langTag}>FR</span>
              </span>
              <textarea
                value={draft.bodyFr}
                onChange={(e) => setDraft({ ...draft, bodyFr: e.target.value })}
                className={styles.textarea}
                rows={9}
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
                  href={`/en/notes/${draft.slug}`}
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
