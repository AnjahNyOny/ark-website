"use client";

import { useState, useTransition } from "react";
import type { SiteCopyData } from "@ark/db";
import { SocialGlyph } from "@/components/SocialCircles";
import type { SocialIconKey } from "@/lib/i18n";
import {
  deleteSocialLinkAction,
  reorderSocialLinksAction,
  saveSiteSettingsAction,
  saveSocialLinkAction,
} from "../actions";
import type { AdminSocialLink } from "../types";
import styles from "../admin.module.css";
import { SvgIconEditor } from "./SvgIconEditor";

interface Props {
  socials: AdminSocialLink[];
  settings: SiteCopyData;
  onSocialsChange: (next: AdminSocialLink[]) => void;
  onSettingsChange: (next: SiteCopyData) => void;
  onNotify: (msg: string, isError?: boolean) => void;
}

function emptySocial(sortOrder: number): Omit<AdminSocialLink, "id"> & { id?: string } {
  return {
    slug: "",
    label: "",
    href: "https://",
    iconKey: "globe",
    iconSvg: null,
    visible: true,
    sortOrder,
  };
}

export function SocialsPanel({
  socials,
  settings,
  onSocialsChange,
  onSettingsChange,
  onNotify,
}: Props) {
  const [selectedId, setSelectedId] = useState<string | "new">(socials[0]?.id ?? "new");
  const [draft, setDraft] = useState<Omit<AdminSocialLink, "id"> & { id?: string }>(
    socials[0] ? { ...socials[0] } : emptySocial(socials.length + 1),
  );
  const [everywhere, setEverywhere] = useState(settings.brand.everywhere);
  const [pending, startTransition] = useTransition();

  const selectSocial = (s: AdminSocialLink) => {
    setSelectedId(s.id);
    setDraft({ ...s });
  };

  const startNew = () => {
    setSelectedId("new");
    setDraft(emptySocial(socials.length + 1));
  };

  const handleSaveEverywhere = (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(async () => {
      const nextSettings: SiteCopyData = {
        ...settings,
        brand: { ...settings.brand, everywhere },
      };
      const res = await saveSiteSettingsAction(nextSettings);
      if (!res.ok || !res.data) {
        onNotify(res.ok ? "Erreur inconnue" : res.error, true);
        return;
      }
      onSettingsChange(res.data);
      onNotify("Mention réseaux sauvegardée · Site mis à jour.");
    });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(async () => {
      const res = await saveSocialLinkAction(draft);
      if (!res.ok || !res.data) {
        onNotify(res.ok ? "Erreur inconnue" : res.error, true);
        return;
      }
      const saved = res.data;
      const exists = socials.some((s) => s.id === saved.id);
      const next = exists ? socials.map((s) => (s.id === saved.id ? saved : s)) : [...socials, saved];
      next.sort((a, b) => a.sortOrder - b.sortOrder);
      onSocialsChange(next);
      selectSocial(saved);
      onNotify(res.message ?? "Sauvegardé.");
    });
  };

  const handleDelete = () => {
    if (!draft.id) return;
    if (!window.confirm(`Supprimer le réseau « ${draft.label} » ?`)) return;
    const idToDelete = draft.id;
    startTransition(async () => {
      const res = await deleteSocialLinkAction(idToDelete);
      if (!res.ok) {
        onNotify(res.error, true);
        return;
      }
      const next = socials.filter((s) => s.id !== idToDelete);
      onSocialsChange(next);
      if (next[0]) selectSocial(next[0]);
      else startNew();
      onNotify(res.message ?? "Supprimé.");
    });
  };

  const move = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= socials.length) return;
    const reordered = [...socials];
    const [moved] = reordered.splice(index, 1);
    if (!moved) return;
    reordered.splice(target, 0, moved);
    const updated = reordered.map((s, i) => ({ ...s, sortOrder: i + 1 }));
    onSocialsChange(updated);
    if (draft.id) {
      const current = updated.find((s) => s.id === draft.id);
      if (current) setDraft((prev) => ({ ...prev, sortOrder: current.sortOrder }));
    }
    startTransition(async () => {
      const res = await reorderSocialLinksAction(updated.map((s) => s.id));
      if (!res.ok) onNotify(res.error, true);
      else onNotify(res.message ?? "Ordre mis à jour.");
    });
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
      <div className={styles.panelHead} style={{ marginBottom: 0 }}>
        <div>
          <span className={styles.kicker}>07 · Réseaux sociaux</span>
          <h1 className={styles.panelTitle}>Liens &amp; icônes ({socials.length})</h1>
          <p className={styles.panelSub}>
            Synchronisés automatiquement entre la section Contact, About et le pied de page.
          </p>
        </div>
        <button type="button" className={styles.btnSecondary} onClick={startNew}>
          + Nouveau réseau
        </button>
      </div>

      {/* Mention "@by4rk, everywhere." */}
      <form onSubmit={handleSaveEverywhere} className={styles.card}>
        <h2 className={styles.cardSectionTitle}>Signature sous les icônes sociales</h2>
        <div className={styles.grid2}>
          <label className={styles.field}>
            <span className={styles.label}>
              <span>Mention</span>
              <span className={styles.langTag}>EN</span>
            </span>
            <input
              value={everywhere.en}
              onChange={(e) => setEverywhere({ ...everywhere, en: e.target.value })}
              className={styles.input}
            />
          </label>
          <label className={styles.field}>
            <span className={styles.label}>
              <span>Mention</span>
              <span className={styles.langTag}>FR</span>
            </span>
            <input
              value={everywhere.fr}
              onChange={(e) => setEverywhere({ ...everywhere, fr: e.target.value })}
              className={styles.input}
            />
          </label>
        </div>
        <div className={styles.actionsBar}>
          <span className={styles.hint}>Affichée à côté des cercles sociaux sur Home, About et Contact.</span>
          <button type="submit" disabled={pending} className={styles.btnPrimary}>
            {pending ? "Enregistrement…" : "Sauvegarder la mention"}
          </button>
        </div>
      </form>

      <div className={styles.split}>
        <div className={styles.itemList}>
          {socials.map((s, idx) => (
            <div
              key={s.id}
              className={`${styles.itemRow} ${selectedId === s.id ? styles.itemRowActive : ""}`}
            >
              <button type="button" className={styles.itemSelect} onClick={() => selectSocial(s)}>
                <span className={styles.itemThumb}>
                  <SocialGlyph iconKey={s.iconKey as SocialIconKey} customSvg={s.iconSvg} size={18} />
                </span>
                <span className={styles.itemInfo}>
                  <span className={styles.itemTitle}>{s.label}</span>
                  <span className={styles.itemMeta}>
                    <span>{s.slug}</span>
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
                  disabled={idx === socials.length - 1 || pending}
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
            {selectedId === "new" ? "Nouveau réseau social" : `Éditer · ${draft.label}`}
          </h2>

          <div className={styles.grid2}>
            <label className={styles.field}>
              <span className={styles.label}>Nom affiché</span>
              <input
                required
                value={draft.label}
                onChange={(e) => setDraft({ ...draft, label: e.target.value })}
                className={styles.input}
                placeholder="GitHub"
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

          <div className={styles.grid2}>
            <label className={styles.field}>
              <span className={styles.label}>URL</span>
              <input
                required
                value={draft.href}
                onChange={(e) => setDraft({ ...draft, href: e.target.value })}
                className={`${styles.input} ${styles.inputMono}`}
                placeholder="https://x.com/by4rk"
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

          <SvgIconEditor
            key={`social-svg-${selectedId}`}
            kind="social"
            presetValue={draft.iconKey}
            customSvg={draft.iconSvg ?? ""}
            onPresetChange={(iconKey) => setDraft({ ...draft, iconKey })}
            onCustomSvgChange={(svg) => setDraft({ ...draft, iconSvg: svg || null })}
          />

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
