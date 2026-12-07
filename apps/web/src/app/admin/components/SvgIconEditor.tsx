"use client";

import { useState } from "react";
import { AppMark } from "@/components/AppMarks";
import { SocialGlyph } from "@/components/SocialCircles";
import { APP_MARK_IDS, SOCIAL_ICON_KEYS, type AppMarkId, type SocialIconKey } from "@/lib/i18n";
import { sanitizeSvg } from "@/lib/svg";
import styles from "../admin.module.css";

interface Props {
  kind: "app" | "social";
  presetValue: string;
  customSvg: string;
  onPresetChange: (value: string) => void;
  onCustomSvgChange: (svg: string) => void;
}

export function SvgIconEditor({
  kind,
  presetValue,
  customSvg,
  onPresetChange,
  onCustomSvgChange,
}: Props) {
  const [mode, setMode] = useState<"preset" | "custom">(customSvg.trim() ? "custom" : "preset");
  const safePreview = customSvg.trim() ? sanitizeSvg(customSvg) : null;
  const hasInvalidSvg = Boolean(customSvg.trim()) && !safePreview;

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    onCustomSvgChange(text);
    setMode("custom");
    e.target.value = "";
  };

  return (
    <div className={styles.svgBox}>
      <div className={styles.svgHeader}>
        <span className={styles.label}>Icône / Logo SVG</span>
        <div className={styles.svgModes}>
          <button
            type="button"
            className={`${styles.svgModeBtn} ${mode === "preset" ? styles.svgModeBtnActive : ""}`}
            onClick={() => {
              setMode("preset");
              if (customSvg) onCustomSvgChange("");
            }}
          >
            Preset Ark
          </button>
          <button
            type="button"
            className={`${styles.svgModeBtn} ${mode === "custom" ? styles.svgModeBtnActive : ""}`}
            onClick={() => setMode("custom")}
          >
            SVG personnalisé
          </button>
        </div>
      </div>

      {mode === "preset" ? (
        <div className={styles.presetGrid}>
          {kind === "app"
            ? APP_MARK_IDS.map((id) => (
                <button
                  key={id}
                  type="button"
                  className={`${styles.presetTile} ${presetValue === id ? styles.presetTileActive : ""}`}
                  onClick={() => onPresetChange(id)}
                >
                  <AppMark id={id} />
                  <span className={styles.presetLabel}>{id}</span>
                </button>
              ))
            : SOCIAL_ICON_KEYS.filter((k) => k !== "custom").map((key) => (
                <button
                  key={key}
                  type="button"
                  className={`${styles.presetTile} ${presetValue === key ? styles.presetTileActive : ""}`}
                  onClick={() => onPresetChange(key)}
                >
                  <SocialGlyph iconKey={key} size={22} />
                  <span className={styles.presetLabel}>{key}</span>
                </button>
              ))}
        </div>
      ) : (
        <>
          <div className={styles.svgPreviewRow}>
            {kind === "app" ? (
              <div className={styles.svgStage}>
                <AppMark
                  id={(APP_MARK_IDS.includes(presetValue as AppMarkId) ? presetValue : "alarobia") as AppMarkId}
                  customSvg={safePreview}
                />
              </div>
            ) : (
              <>
                <div className={styles.svgStageCircle}>
                  <SocialGlyph iconKey={presetValue as SocialIconKey} customSvg={safePreview} size={20} />
                </div>
                <div className={styles.svgStageCircle} style={{ width: 36, height: 36 }}>
                  <SocialGlyph iconKey={presetValue as SocialIconKey} customSvg={safePreview} size={17} />
                </div>
              </>
            )}

            <div style={{ display: "flex", flexDirection: "column", gap: 8, flex: 1, minWidth: 200 }}>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
                <label className={styles.fileUploadLabel}>
                  Importer .svg
                  <input type="file" accept=".svg,image/svg+xml" onChange={handleFile} hidden />
                </label>
                {customSvg && (
                  <button type="button" className={styles.btnDanger} onClick={() => onCustomSvgChange("")}>
                    Effacer
                  </button>
                )}
              </div>
              <p className={styles.hint}>
                {hasInvalidSvg
                  ? "SVG refusé : utilisez un <svg viewBox=...>…</svg> vectoriel pur sans script ni style."
                  : safePreview
                    ? "SVG assaini et prêt pour l'affichage en direct."
                    : "Collez le code <svg>…</svg> (utilisez stroke=\"currentColor\" ou #D6C7AE pour respecter la charte Ark)."}
              </p>
            </div>
          </div>

          <textarea
            value={customSvg}
            onChange={(e) => onCustomSvgChange(e.target.value)}
            placeholder='<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2"><path d="..."/></svg>'
            className={`${styles.textarea} ${styles.textareaMono}`}
            rows={5}
            spellCheck={false}
          />
        </>
      )}
    </div>
  );
}
