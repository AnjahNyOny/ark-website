"use client";

import { useState, useTransition } from "react";
import type { SiteCopyData } from "@ark/db";
import {
  deleteNowEntryAction,
  reorderNowEntriesAction,
  saveNowEntryAction,
  saveSiteSettingsAction,
} from "../actions";
import type { AdminNowEntry } from "../types";
import styles from "../admin.module.css";

interface Props {
  entries: AdminNowEntry[];
  settings: SiteCopyData;
  onEntriesChange: (next: AdminNowEntry[]) => void;
  onSettingsChange: (next: SiteCopyData) => void;
  onNotify: (msg: string, isError?: boolean) => void;
}

function emptyEntry(sortOrder: number): Omit<AdminNowEntry, "id"> & { id?: string } {
  const now = new Date();
  const dateLabel = `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, "0")}`;
  return {
    dateLabel,
    textEn: "",
    textFr: "",
    visible: true,
    sortOrder,
  };
}

export function NowPanel({
  entries,
  settings,
  onEntriesChange,
  onSettingsChange,
  onNotify,
}: Props) {
  const [selectedId, setSelectedId] = useState<string | "new">(entries[0]?.id ?? "new");
  const [draft, setDraft] = useState<Omit<AdminNowEntry, "id"> & { id?: string }>(
    entries[0] ? { ...entries[0] } : emptyEntry(entries.length + 1),
  );
  const [nowHeader, setNowHeader] = useState(settings.sections.now);
  const [pending, startTransition] = useTransition();

  const selectEntry = (e: AdminNowEntry) => {
    setSelectedId(e.id);
    setDraft({ ...e });
  };

  const startNew = () => {
    setSelectedId("new");
    setDraft(emptyEntry(entries.length + 1));
  };

  const handleSaveHeader = (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(async () => {
      const nextSettings: SiteCopyData = {
        ...settings,
        sections: { ...settings.sections, now: nowHeader },
      };
      const res = await saveSiteSettingsAction(nextSettings);
      if (!res.ok || !res.data) {
        onNotify(res.ok ? "Erreur inconnue" : res.error, true);
        return;
      }
      onSettingsChange(res.data);
      onNotify("En-tête Now sauvegardé · Site mis à jour.");
    });
  };

  const handleSaveEntry = (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(async () => {
      const res = await saveNowEntryAction(draft);
      if (!res.ok || !res.data) {
        onNotify(res.ok ? "Erreur inconnue" : res.error, true);
        return;
      }
      const saved = res.data;
      const exists = entries.some((x) => x.id === saved.id);
      const next = exists ? entries.map((x) => (x.id === saved.id ? saved : x)) : [...entries, saved];
      next.sort((a, b) => a.sortOrder - b.sortOrder);
      onEntriesChange(next);
      selectEntry(saved);
      onNotify(res.message ?? "Sauvegardé.");
    });
  };

  const handleDeleteEntry = () => {
    if (!draft.id) return;
    if (!window.confirm("Supprimer cette entrée du journal Now ?")) return;
    const idToDelete = draft.id;
    startTransition(async () => {
      const res = await deleteNowEntryAction(idToDelete);
      if (!res.ok) {
        onNotify(res.error, true);
        return;
      }
      const next = entries.filter((x) => x.id !== idToDelete);
      onEntriesChange(next);
      if (next[0]) selectEntry(next[0]);
      else startNew();
      onNotify(res.message ?? "Supprimée.");
    });
  };

  const move = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= entries.length) return;
    const reordered = [...entries];
    const [moved] = reordered.splice(index, 1);
    if (!moved) return;
    reordered.splice(target, 0, moved);
    const updated = reordered.map((x, i) => ({ ...x, sortOrder: i + 1 }));
    onEntriesChange(updated);
    if (draft.id) {
      const current = updated.find((x) => x.id === draft.id);
      if (current) setDraft((prev) => ({ ...prev, sortOrder: current.sortOrder }));
    }
    startTransition(async () => {
      const res = await reorderNowEntriesAction(updated.map((x) => x.id));
      if (!res.ok) onNotify(res.error, true);
      else onNotify(res.message ?? "Ordre mis à jour.");
    });
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
      <div className={styles.panelHead} style={{ marginBottom: 0 }}>
        <div>
          <span className={styles.kicker}>04 · Section Now</span>
          <h1 className={styles.panelTitle}>En ce moment ({entries.length})</h1>
          <p className={styles.panelSub}>
            Encart Now sur la page d&apos;accueil et journal chronologique complet sur /now.
          </p>
        </div>
        <button type="button" className={styles.btnSecondary} onClick={startNew}>
          + Nouvelle entrée
        </button>
      </div>

      {/* Bloc En-tête Now */}
      <form onSubmit={handleSaveHeader} className={styles.card}>
        <h2 className={styles.cardSectionTitle}>Encart principal (Accueil &amp; /now)</h2>
        <div className={styles.grid2}>
          <label className={styles.field}>
            <span className={styles.label}>
              <span>Introduction (Lead)</span>
              <span className={styles.langTag}>EN</span>
            </span>
            <textarea
              value={nowHeader.lead.en}
              onChange={(e) => setNowHeader({ ...nowHeader, lead: { ...nowHeader.lead, en: e.target.value } })}
              className={styles.textarea}
              rows={3}
            />
          </label>
          <label className={styles.field}>
            <span className={styles.label}>
              <span>Introduction (Lead)</span>
              <span className={styles.langTag}>FR</span>
            </span>
            <textarea
              value={nowHeader.lead.fr}
              onChange={(e) => setNowHeader({ ...nowHeader, lead: { ...nowHeader.lead, fr: e.target.value } })}
              className={styles.textarea}
              rows={3}
            />
          </label>
        </div>
        <div className={styles.grid2}>
          <label className={styles.field}>
            <span className={styles.label}>
              <span>Date de mise à jour</span>
              <span className={styles.langTag}>EN</span>
            </span>
            <input
              value={nowHeader.updated.en}
              onChange={(e) =>
                setNowHeader({ ...nowHeader, updated: { ...nowHeader.updated, en: e.target.value } })
              }
              className={styles.input}
            />
          </label>
          <label className={styles.field}>
            <span className={styles.label}>
              <span>Date de mise à jour</span>
              <span className={styles.langTag}>FR</span>
            </span>
            <input
              value={nowHeader.updated.fr}
              onChange={(e) =>
                setNowHeader({ ...nowHeader, updated: { ...nowHeader.updated, fr: e.target.value } })
              }
              className={styles.input}
            />
          </label>
        </div>
        <div className={styles.actionsBar}>
          <span className={styles.hint}>Met à jour la carte Now de la Home et l&apos;en-tête de /now.</span>
          <button type="submit" disabled={pending} className={styles.btnPrimary}>
            {pending ? "Enregistrement…" : "Sauvegarder l'en-tête"}
          </button>
        </div>
      </form>

      {/* Journal des entrées */}
      <div className={styles.split}>
        <div className={styles.itemList}>
          {entries.map((item, idx) => (
            <div
              key={item.id}
              className={`${styles.itemRow} ${selectedId === item.id ? styles.itemRowActive : ""}`}
            >
              <button type="button" className={styles.itemSelect} onClick={() => selectEntry(item)}>
                <span className={styles.itemInfo}>
                  <span className={styles.itemTitle}>{item.textFr || item.textEn}</span>
                  <span className={styles.itemMeta}>
                    <span>{item.dateLabel}</span>
                    <span className={`${styles.badge} ${item.visible ? styles.badgeLive : styles.badgeHidden}`}>
                      {item.visible ? "visible" : "masqué"}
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
                  disabled={idx === entries.length - 1 || pending}
                  onClick={() => move(idx, 1)}
                  aria-label="Descendre"
                >
                  ↓
                </button>
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={handleSaveEntry} className={styles.card}>
          <h2 className={styles.cardSectionTitle}>
            {selectedId === "new" ? "Nouvelle entrée Now" : `Éditer entrée · ${draft.dateLabel}`}
          </h2>

          <div className={styles.grid2}>
            <label className={styles.field}>
              <span className={styles.label}>Date (ex. 2026.12)</span>
              <input
                value={draft.dateLabel}
                onChange={(e) => setDraft({ ...draft, dateLabel: e.target.value })}
                className={`${styles.input} ${styles.inputMono}`}
              />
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
              checked={draft.visible}
              onChange={(e) => setDraft({ ...draft, visible: e.target.checked })}
            />
            <span>Visible sur le site public</span>
          </label>

          <div className={styles.grid2}>
            <label className={styles.field}>
              <span className={styles.label}>
                <span>Entrée</span>
                <span className={styles.langTag}>EN</span>
              </span>
              <textarea
                value={draft.textEn}
                onChange={(e) => setDraft({ ...draft, textEn: e.target.value })}
                className={styles.textarea}
                rows={4}
              />
            </label>
            <label className={styles.field}>
              <span className={styles.label}>
                <span>Entrée</span>
                <span className={styles.langTag}>FR</span>
              </span>
              <textarea
                value={draft.textFr}
                onChange={(e) => setDraft({ ...draft, textFr: e.target.value })}
                className={styles.textarea}
                rows={4}
              />
            </label>
          </div>

          <div className={styles.actionsBar}>
            <div>
              {draft.id && (
                <button type="button" className={styles.btnDanger} disabled={pending} onClick={handleDeleteEntry}>
                  Supprimer
                </button>
              )}
            </div>
            <button type="submit" disabled={pending} className={styles.btnPrimary}>
              {pending ? "Enregistrement…" : "Sauvegarder l'entrée"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
