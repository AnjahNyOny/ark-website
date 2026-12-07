"use client";

import { useState, useTransition } from "react";
import type { SiteCopyData } from "@ark/db";
import {
  deleteServiceAction,
  reorderServicesAction,
  saveServiceAction,
  saveSiteSettingsAction,
} from "../actions";
import type { AdminService } from "../types";
import styles from "../admin.module.css";

interface Props {
  services: AdminService[];
  settings: SiteCopyData;
  onServicesChange: (next: AdminService[]) => void;
  onSettingsChange: (next: SiteCopyData) => void;
  onNotify: (msg: string, isError?: boolean) => void;
}

function emptyService(sortOrder: number): Omit<AdminService, "id"> & { id?: string } {
  return {
    code: `S-${String(sortOrder).padStart(2, "0")}`,
    titleEn: "",
    titleFr: "",
    detailEn: "",
    detailFr: "",
    deliverableEn: "",
    deliverableFr: "",
    visible: true,
    sortOrder,
  };
}

export function ServicesPanel({
  services,
  settings,
  onServicesChange,
  onSettingsChange,
  onNotify,
}: Props) {
  const [selectedId, setSelectedId] = useState<string | "new">(services[0]?.id ?? "new");
  const [draft, setDraft] = useState<Omit<AdminService, "id"> & { id?: string }>(
    services[0] ? { ...services[0] } : emptyService(services.length + 1),
  );
  const [svcHeader, setSvcHeader] = useState(settings.sections.services);
  const [pending, startTransition] = useTransition();

  const selectService = (s: AdminService) => {
    setSelectedId(s.id);
    setDraft({ ...s });
  };

  const startNew = () => {
    setSelectedId("new");
    setDraft(emptyService(services.length + 1));
  };

  const handleSaveHeader = (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(async () => {
      const nextSettings: SiteCopyData = {
        ...settings,
        sections: { ...settings.sections, services: svcHeader },
      };
      const res = await saveSiteSettingsAction(nextSettings);
      if (!res.ok || !res.data) {
        onNotify(res.ok ? "Erreur inconnue" : res.error, true);
        return;
      }
      onSettingsChange(res.data);
      onNotify("En-tête Services sauvegardé · Site mis à jour.");
    });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(async () => {
      const res = await saveServiceAction(draft);
      if (!res.ok || !res.data) {
        onNotify(res.ok ? "Erreur inconnue" : res.error, true);
        return;
      }
      const saved = res.data;
      const exists = services.some((s) => s.id === saved.id);
      const next = exists ? services.map((s) => (s.id === saved.id ? saved : s)) : [...services, saved];
      next.sort((a, b) => a.sortOrder - b.sortOrder);
      onServicesChange(next);
      selectService(saved);
      onNotify(res.message ?? "Sauvegardé.");
    });
  };

  const handleDelete = () => {
    if (!draft.id) return;
    if (!window.confirm(`Supprimer le service « ${draft.titleFr || draft.titleEn} » ?`)) return;
    const idToDelete = draft.id;
    startTransition(async () => {
      const res = await deleteServiceAction(idToDelete);
      if (!res.ok) {
        onNotify(res.error, true);
        return;
      }
      const next = services.filter((s) => s.id !== idToDelete);
      onServicesChange(next);
      if (next[0]) selectService(next[0]);
      else startNew();
      onNotify(res.message ?? "Supprimé.");
    });
  };

  const move = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= services.length) return;
    const reordered = [...services];
    const [moved] = reordered.splice(index, 1);
    if (!moved) return;
    reordered.splice(target, 0, moved);
    const updated = reordered.map((s, i) => ({ ...s, sortOrder: i + 1 }));
    onServicesChange(updated);
    if (draft.id) {
      const current = updated.find((s) => s.id === draft.id);
      if (current) setDraft((prev) => ({ ...prev, sortOrder: current.sortOrder }));
    }
    startTransition(async () => {
      const res = await reorderServicesAction(updated.map((s) => s.id));
      if (!res.ok) onNotify(res.error, true);
      else onNotify(res.message ?? "Ordre mis à jour.");
    });
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
      <div className={styles.panelHead} style={{ marginBottom: 0 }}>
        <div>
          <span className={styles.kicker}>05 · Services (Work together)</span>
          <h1 className={styles.panelTitle}>Services ({services.length})</h1>
          <p className={styles.panelSub}>
            Offres affichées dans la grille Work together sur la Home et sur /services.
          </p>
        </div>
        <button type="button" className={styles.btnSecondary} onClick={startNew}>
          + Nouveau service
        </button>
      </div>

      {/* En-tête Services */}
      <form onSubmit={handleSaveHeader} className={styles.card}>
        <h2 className={styles.cardSectionTitle}>En-tête &amp; appel à l&apos;action</h2>
        <div className={styles.grid2}>
          <label className={styles.field}>
            <span className={styles.label}>
              <span>Titre</span>
              <span className={styles.langTag}>EN</span>
            </span>
            <input
              value={svcHeader.title.en}
              onChange={(e) => setSvcHeader({ ...svcHeader, title: { ...svcHeader.title, en: e.target.value } })}
              className={styles.input}
            />
          </label>
          <label className={styles.field}>
            <span className={styles.label}>
              <span>Titre</span>
              <span className={styles.langTag}>FR</span>
            </span>
            <input
              value={svcHeader.title.fr}
              onChange={(e) => setSvcHeader({ ...svcHeader, title: { ...svcHeader.title, fr: e.target.value } })}
              className={styles.input}
            />
          </label>
        </div>
        <div className={styles.grid2}>
          <label className={styles.field}>
            <span className={styles.label}>
              <span>Sous-titre</span>
              <span className={styles.langTag}>EN</span>
            </span>
            <input
              value={svcHeader.sub.en}
              onChange={(e) => setSvcHeader({ ...svcHeader, sub: { ...svcHeader.sub, en: e.target.value } })}
              className={styles.input}
            />
          </label>
          <label className={styles.field}>
            <span className={styles.label}>
              <span>Sous-titre</span>
              <span className={styles.langTag}>FR</span>
            </span>
            <input
              value={svcHeader.sub.fr}
              onChange={(e) => setSvcHeader({ ...svcHeader, sub: { ...svcHeader.sub, fr: e.target.value } })}
              className={styles.input}
            />
          </label>
        </div>
        <div className={styles.grid2}>
          <label className={styles.field}>
            <span className={styles.label}>
              <span>Bouton CTA</span>
              <span className={styles.langTag}>EN</span>
            </span>
            <input
              value={svcHeader.cta.en}
              onChange={(e) => setSvcHeader({ ...svcHeader, cta: { ...svcHeader.cta, en: e.target.value } })}
              className={styles.input}
            />
          </label>
          <label className={styles.field}>
            <span className={styles.label}>
              <span>Bouton CTA</span>
              <span className={styles.langTag}>FR</span>
            </span>
            <input
              value={svcHeader.cta.fr}
              onChange={(e) => setSvcHeader({ ...svcHeader, cta: { ...svcHeader.cta, fr: e.target.value } })}
              className={styles.input}
            />
          </label>
        </div>
        <div className={styles.actionsBar}>
          <span className={styles.hint}>Répercuté sur la section Work together et /services.</span>
          <button type="submit" disabled={pending} className={styles.btnPrimary}>
            {pending ? "Enregistrement…" : "Sauvegarder l'en-tête"}
          </button>
        </div>
      </form>

      {/* Liste + Éditeur des cartes Services */}
      <div className={styles.split}>
        <div className={styles.itemList}>
          {services.map((s, idx) => (
            <div
              key={s.id}
              className={`${styles.itemRow} ${selectedId === s.id ? styles.itemRowActive : ""}`}
            >
              <button type="button" className={styles.itemSelect} onClick={() => selectService(s)}>
                <span className={styles.itemInfo}>
                  <span className={styles.itemTitle}>{s.titleFr || s.titleEn}</span>
                  <span className={styles.itemMeta}>
                    <span>{s.code}</span>
                    <span className={`${styles.badge} ${s.visible ? styles.badgeLive : styles.badgeHidden}`}>
                      {s.visible ? "visible" : "masqué"}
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
                  disabled={idx === services.length - 1 || pending}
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
            {selectedId === "new" ? "Nouveau service" : `Éditer · ${draft.code}`}
          </h2>

          <div className={styles.grid2}>
            <label className={styles.field}>
              <span className={styles.label}>Code (ex. S-01)</span>
              <input
                value={draft.code}
                onChange={(e) => setDraft({ ...draft, code: e.target.value })}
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
                <span>Description</span>
                <span className={styles.langTag}>EN</span>
              </span>
              <textarea
                value={draft.detailEn}
                onChange={(e) => setDraft({ ...draft, detailEn: e.target.value })}
                className={styles.textarea}
                rows={4}
              />
            </label>
            <label className={styles.field}>
              <span className={styles.label}>
                <span>Description</span>
                <span className={styles.langTag}>FR</span>
              </span>
              <textarea
                value={draft.detailFr}
                onChange={(e) => setDraft({ ...draft, detailFr: e.target.value })}
                className={styles.textarea}
                rows={4}
              />
            </label>
          </div>

          <div className={styles.grid2}>
            <label className={styles.field}>
              <span className={styles.label}>
                <span>Livrable</span>
                <span className={styles.langTag}>EN</span>
              </span>
              <input
                value={draft.deliverableEn}
                onChange={(e) => setDraft({ ...draft, deliverableEn: e.target.value })}
                className={styles.input}
              />
            </label>
            <label className={styles.field}>
              <span className={styles.label}>
                <span>Livrable</span>
                <span className={styles.langTag}>FR</span>
              </span>
              <input
                value={draft.deliverableFr}
                onChange={(e) => setDraft({ ...draft, deliverableFr: e.target.value })}
                className={styles.input}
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
            <button type="submit" disabled={pending} className={styles.btnPrimary}>
              {pending ? "Enregistrement…" : "Sauvegarder"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
