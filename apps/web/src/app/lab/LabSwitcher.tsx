"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./LabSwitcher.module.css";

const LINKS = [
  { href: "/lab", label: "Index" },
  { href: "/lab/a", label: "A · Instrument" },
  { href: "/lab/b", label: "B · Craft" },
  { href: "/lab/c", label: "C · Silence" },
];

export function LabSwitcher() {
  const path = usePathname();
  const [open, setOpen] = useState(true);

  return (
    <aside className={styles.wrap} aria-label="Design lab switcher">
      {open ? (
        <div className={styles.pill}>
          <span className={styles.tag}>LAB</span>
          {LINKS.map((l) => {
            const active = path === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`${styles.link} ${active ? styles.active : ""}`}
              >
                {l.label}
              </Link>
            );
          })}
          <button
            type="button"
            className={styles.toggle}
            onClick={() => setOpen(false)}
            aria-label="Hide lab bar"
            title="Réduire"
          >
            ×
          </button>
        </div>
      ) : (
        <button
          type="button"
          className={styles.collapsed}
          onClick={() => setOpen(true)}
          aria-label="Open lab switcher"
        >
          LAB
        </button>
      )}
    </aside>
  );
}
