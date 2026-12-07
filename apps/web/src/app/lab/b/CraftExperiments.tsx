"use client";

import { useRef, useState } from "react";
import type { Lang } from "../data";
import styles from "./page.module.css";

interface Props {
  lang: Lang;
}

const COLS = 8;
const ROWS = 4;

/**
 * Trois micro-expériences tactiles façon Rauno.me, manipulables dès le Hero.
 */
export function CraftExperiments({ lang }: Props) {
  // 1. Champ d'aiguilles magnétiques
  const fieldRef = useRef<HTMLDivElement | null>(null);
  const [cursor, setCursor] = useState<{ x: number; y: number } | null>(null);

  // 2. Scrubber géométrique de l'arche Ark
  const [morph, setMorph] = useState(72);

  // 3. Interrupteur tactile haute précision
  const [mode, setMode] = useState<"quiet" | "live">("live");

  const gapDeg = 3 + ((100 - morph) / 100) * 32;
  const rad = (gapDeg * Math.PI) / 180;
  const r = 34;
  const cx = 60;
  const cy = 62;
  const lx = cx - Math.sin(rad) * r;
  const ly = cy - Math.cos(rad) * r;
  const rx = cx + Math.sin(rad) * r;
  const ry = cy - Math.cos(rad) * r;

  return (
    <div className={styles.expGrid}>
      {/* Expérience 01 : Champ d'aiguilles magnétiques */}
      <div
        ref={fieldRef}
        className={styles.expCard}
        onPointerMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          setCursor({ x: e.clientX - rect.left, y: e.clientY - rect.top });
        }}
        onPointerLeave={() => setCursor(null)}
      >
        <div className={styles.expHead}>
          <span>01 · {lang === "en" ? "MAGNETIC FIELD" : "CHAMP MAGNÉTIQUE"}</span>
          <span className={styles.expHint}>{lang === "en" ? "Move cursor" : "Déplacer"}</span>
        </div>
        <div className={styles.needleGrid}>
          {Array.from({ length: COLS * ROWS }).map((_, idx) => {
            const col = idx % COLS;
            const row = Math.floor(idx / COLS);
            let angle = -45;
            let near = 0;
            if (cursor && fieldRef.current) {
              const w = fieldRef.current.clientWidth;
              const h = fieldRef.current.clientHeight;
              const nx = ((col + 0.5) / COLS) * (w - 40) + 20;
              const ny = ((row + 0.5) / ROWS) * (h - 72) + 52;
              const dx = cursor.x - nx;
              const dy = cursor.y - ny;
              angle = (Math.atan2(dy, dx) * 180) / Math.PI;
              const dist = Math.hypot(dx, dy);
              near = Math.max(0, 1 - dist / 150);
            }
            return (
              <span key={idx} className={styles.needleCell}>
                <i
                  className={styles.needle}
                  style={{
                    transform: `rotate(${angle.toFixed(1)}deg) scaleX(${(1 + near * 0.45).toFixed(2)})`,
                    opacity: 0.28 + near * 0.72,
                    background: near > 0.55 ? "var(--ark-stone)" : "var(--fg)",
                  }}
                />
              </span>
            );
          })}
        </div>
      </div>

      {/* Expérience 02 : Scrubber géométrique de l'arche */}
      <div className={styles.expCard}>
        <div className={styles.expHead}>
          <span>02 · {lang === "en" ? "KEYSTONE SCRUB" : "CLÉ DE VOÛTE"}</span>
          <span className={styles.expHint}>{morph}%</span>
        </div>
        <div className={styles.scrubStage}>
          <svg viewBox="0 0 120 100" aria-hidden="true">
            <line x1="60" y1="12" x2="60" y2="88" strokeDasharray="2 4" strokeOpacity="0.22" />
            <path
              d={`M ${cx - r} 88 L ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${lx.toFixed(2)} ${ly.toFixed(2)}`}
              stroke="var(--fg)"
              strokeWidth="4.5"
            />
            <path
              d={`M ${cx + r} 88 L ${cx + r} ${cy} A ${r} ${r} 0 0 0 ${rx.toFixed(2)} ${ry.toFixed(2)}`}
              stroke="var(--fg)"
              strokeWidth="4.5"
            />
            <circle cx={lx} cy={ly} r="2" fill="var(--ark-stone)" stroke="none" />
            <circle cx={rx} cy={ry} r="2" fill="var(--ark-stone)" stroke="none" />
          </svg>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={morph}
          aria-label="Morph arch keystone"
          className={styles.scrubSlider}
          onChange={(e) => setMorph(Number(e.target.value))}
        />
      </div>

      {/* Expérience 03 : État système & oscillateur minimal */}
      <div className={styles.expCard}>
        <div className={styles.expHead}>
          <span>03 · {lang === "en" ? "RUNTIME SIGNAL" : "SIGNAL SYSTÈME"}</span>
          <button
            type="button"
            className={styles.pillToggle}
            onClick={() => setMode((m) => (m === "live" ? "quiet" : "live"))}
          >
            <i className={mode === "live" ? styles.ledRed : styles.ledMute} />
            {mode === "live" ? (lang === "en" ? "LIVE" : "ACTIF") : lang === "en" ? "QUIET" : "CALME"}
          </button>
        </div>
        <div className={styles.oscBox}>
          {Array.from({ length: 18 }).map((_, i) => (
            <span
              key={i}
              className={`${styles.oscBar} ${mode === "live" ? styles.oscAlive : ""}`}
              style={{
                animationDelay: `${(i * 0.08).toFixed(2)}s`,
                height: mode === "live" ? undefined : `${16 + ((i * 7) % 24)}%`,
              }}
            />
          ))}
        </div>
        <p className={styles.expCaption}>
          {lang === "en"
            ? "Vercel Edge · Neon Postgres · Fly.io demos"
            : "Vercel Edge · Neon Postgres · Démos Fly.io"}
        </p>
      </div>
    </div>
  );
}
