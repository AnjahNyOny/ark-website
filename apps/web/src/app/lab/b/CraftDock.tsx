"use client";

import { useRef, useState } from "react";
import { NAV_LABELS, type Lang, type NavId } from "../data";
import styles from "./page.module.css";

interface Props {
  lang: Lang;
  active: NavId;
  onSelect: (id: NavId) => void;
  onOpenCmd: () => void;
}

const DOCK_ITEMS: { id: NavId; path: string }[] = [
  { id: "home", path: "M5 21V12.5A7 7 0 0 1 11 5.6M19 21V12.5A7 7 0 0 0 13 5.6" },
  { id: "projects", path: "M4 8.5L12 4.5L20 8.5L12 12.5Z M4 13L12 17L20 13 M4 17.5L12 21.5L20 17.5" },
  { id: "demos", path: "M12 4v4M12 16v4M4 12h4M16 12h4M6.3 6.3l2.8 2.8M14.9 14.9l2.8 2.8M17.7 6.3l-2.8 2.8M9.1 14.9l-2.8 2.8" },
  { id: "notes", path: "M6 5h12v14H6z M9 9.5h6 M9 13h4.5" },
  { id: "now", path: "M12 4a8 8 0 1 0 8 8 M12 8v4l3 2" },
  { id: "services", path: "M5 17L17 5 M11 5h6v6 M5 11v6h6" },
  { id: "about", path: "M12 5a4 4 0 1 0 0 8a4 4 0 1 0 0-8 M5 20a7 7 0 0 1 14 0" },
  { id: "contact", path: "M4 7h16v10H4z M4 7l8 6l8-6" },
];

/**
 * Dock magnétique façon Rauno.me :
 * - Grossissement gaussien continu basé sur la position horizontale du curseur (desktop).
 * - Rebond discret au clic, neutre au survol sur mobile.
 */
export function CraftDock({ lang, active, onSelect, onOpenCmd }: Props) {
  const dockRef = useRef<HTMLDivElement | null>(null);
  const [mouseX, setMouseX] = useState<number | null>(null);
  const [bounced, setBounced] = useState<string | null>(null);

  const supportsHover = () =>
    typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const getScale = (idx: number, total: number) => {
    if (mouseX === null || !dockRef.current) return 1;
    const width = dockRef.current.clientWidth;
    const itemCenter = ((idx + 0.5) / total) * width;
    const dist = Math.abs(mouseX - itemCenter);
    const influence = Math.exp(-(dist * dist) / (2 * 56 * 56));
    return 1 + influence * 0.42;
  };

  const handleClick = (id: NavId) => {
    setBounced(id);
    setTimeout(() => setBounced((curr) => (curr === id ? null : curr)), 360);
    onSelect(id);
    const el = document.getElementById(`b-${id}`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <nav className={styles.dockOuter} aria-label="Floating craft dock">
      <div
        ref={dockRef}
        className={styles.dock}
        onMouseMove={(e) => {
          if (!supportsHover()) return;
          const r = e.currentTarget.getBoundingClientRect();
          setMouseX(e.clientX - r.left);
        }}
        onMouseLeave={() => setMouseX(null)}
      >
        {DOCK_ITEMS.map((item, idx) => {
          const scale = getScale(idx, DOCK_ITEMS.length + 1);
          const lift = (scale - 1) * -18;
          const isActive = active === item.id;
          return (
            <button
              key={item.id}
              type="button"
              className={`${styles.dockBtn} ${isActive ? styles.dockActive : ""} ${bounced === item.id ? styles.dockBounce : ""}`}
              style={{ transform: `translateY(${lift.toFixed(1)}px) scale(${scale.toFixed(3)})` }}
              aria-label={NAV_LABELS[item.id][lang]}
              onClick={() => handleClick(item.id)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d={item.path} />
              </svg>
              <span className={styles.dockTip}>{NAV_LABELS[item.id][lang]}</span>
              {isActive && <span className={styles.dockDot} aria-hidden="true" />}
            </button>
          );
        })}

        <span className={styles.dockDivider} aria-hidden="true" />

        <button
          type="button"
          className={styles.dockBtn}
          style={{
            transform: `translateY(${((getScale(DOCK_ITEMS.length, DOCK_ITEMS.length + 1) - 1) * -18).toFixed(1)}px) scale(${getScale(DOCK_ITEMS.length, DOCK_ITEMS.length + 1).toFixed(3)})`,
          }}
          aria-label="Command palette"
          onClick={onOpenCmd}
        >
          <span className={styles.cmdGlyph}>⌘K</span>
          <span className={styles.dockTip}>{lang === "en" ? "Command" : "Commande"}</span>
        </button>
      </div>
    </nav>
  );
}
