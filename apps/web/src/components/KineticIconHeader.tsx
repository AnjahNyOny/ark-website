"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { NAV_LABELS, NAV_ORDER, type Lang, type NavId } from "@/lib/i18n";
import styles from "./KineticIconHeader.module.css";

interface Props {
  lang: Lang;
}

/**
 * Header officiel 4rk.app v2 :
 * - 100 % icônes sans texte dans la barre, inspiré de Teenage Engineering.
 * - Chaque icône renvoie directement à sa page et possède une animation unique au survol ET au clic.
 * - Sur mobile / tactile : aucune animation collante au survol, déclenchement uniquement au clic/tap.
 * - Volet mécanique split-flap pour basculer /en ↔ /fr en conservant la page courante.
 */
export function KineticIconHeader({ lang }: Props) {
  const pathname = usePathname() || `/${lang}`;
  const router = useRouter();

  const [clicked, setClicked] = useState<Partial<Record<NavId | "lang", number>>>({});
  const [hovered, setHovered] = useState<NavId | "lang" | null>(null);
  const [tapNotice, setTapNotice] = useState<string | null>(null);

  const restPath = pathname.replace(/^\/(en|fr)(?=\/|$)/, "") || "/";
  const active: NavId =
    restPath === "/"
      ? "home"
      : (NAV_ORDER.find((n) => n.path && restPath.startsWith(n.path))?.id ?? "home");

  // Physique d'inertie réelle (RAF) pour la couronne rotative de l'icône Démos (▶)
  const dialRingRef = useRef<SVGGElement | null>(null);
  const dialState = useRef({ angle: 0, vel: 0, hovering: false, raf: 0 });

  useEffect(() => {
    let running = true;
    const step = () => {
      if (!running) return;
      const st = dialState.current;
      if (st.hovering) {
        st.vel += (6.5 - st.vel) * 0.08;
      } else {
        st.vel *= 0.95;
        if (st.vel < 0.04) st.vel = 0;
      }
      if (st.vel > 0) {
        st.angle = (st.angle + st.vel) % 360;
        if (dialRingRef.current) {
          dialRingRef.current.style.transform = `rotate(${st.angle.toFixed(2)}deg)`;
        }
      }
      st.raf = requestAnimationFrame(step);
    };
    dialState.current.raf = requestAnimationFrame(step);
    return () => {
      running = false;
      cancelAnimationFrame(dialState.current.raf);
    };
  }, []);

  const supportsHover = () =>
    typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const triggerClickAnim = (key: NavId | "lang") => {
    setClicked((prev) => ({ ...prev, [key]: (prev[key] ?? 0) + 1 }));
    if (key === "demos") {
      dialState.current.vel = Math.min(28, dialState.current.vel + 20);
    }
    setTapNotice(key === "lang" ? (lang === "en" ? "FRANÇAIS" : "ENGLISH") : NAV_LABELS[key][lang]);
  };

  useEffect(() => {
    if (!tapNotice) return;
    const t = setTimeout(() => setTapNotice(null), 1600);
    return () => clearTimeout(t);
  }, [tapNotice]);

  const handleEnter = (key: NavId | "lang") => {
    if (!supportsHover()) return;
    setHovered(key);
    if (key === "demos") dialState.current.hovering = true;
  };

  const handleLeave = (key: NavId | "lang") => {
    if (!supportsHover()) return;
    setHovered((curr) => (curr === key ? null : curr));
    if (key === "demos") dialState.current.hovering = false;
  };

  const handleNavClick = (id: NavId, path: string) => {
    triggerClickAnim(id);
    const target = `/${lang}${path}`;
    if (pathname === target) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      setTimeout(() => router.push(target), 110);
    }
  };

  const handleLangClick = () => {
    triggerClickAnim("lang");
    const nextLang: Lang = lang === "en" ? "fr" : "en";
    const nextPath = pathname.replace(/^\/(en|fr)(?=\/|$)/, `/${nextLang}`);
    setTimeout(() => router.push(nextPath || `/${nextLang}`), 150);
  };

  return (
    <header className={styles.bar} aria-label="Primary navigation">
      <div className={styles.rail}>
        <nav className={styles.group} aria-label="Main">
          {NAV_ORDER.map(({ id, num, path }) => {
            const isActive = active === id;
            const clickSeq = clicked[id] ?? 0;
            const label = NAV_LABELS[id][lang];
            return (
              <button
                key={id}
                type="button"
                className={`${styles.cell} ${styles[`icon_${id}`]} ${isActive ? styles.active : ""}`}
                aria-label={label}
                aria-current={isActive ? "page" : undefined}
                onMouseEnter={() => handleEnter(id)}
                onMouseLeave={() => handleLeave(id)}
                onClick={() => handleNavClick(id, path)}
              >
                <span className={styles.iconWrap} key={`${id}-${clickSeq}`} data-burst={clickSeq > 0 ? "1" : "0"}>
                  {/* 00 Home — Arche Ark (conservée) */}
                  {id === "home" && (
                    <svg viewBox="0 0 28 28" className={styles.svg} aria-hidden="true">
                      <line className={styles.keystoneBeam} x1="14" y1="4" x2="14" y2="23" />
                      <path className={styles.archLeft} d="M6 23V13.4A8 8 0 0 1 12.6 5.5" />
                      <path className={styles.archRight} d="M22 23V13.4A8 8 0 0 0 15.4 5.5" />
                    </svg>
                  )}

                  {/* 01 Projects — Dossier / Blueprint qui s'entrouvre */}
                  {id === "projects" && (
                    <svg viewBox="0 0 28 28" className={styles.svg} aria-hidden="true">
                      <path className={styles.folderBack} d="M4.5 9.5V7.5A1.5 1.5 0 0 1 6 6H11L13 8.5H22A1.5 1.5 0 0 1 23.5 10V12" />
                      <g className={styles.folderSheet}>
                        <rect x="7.5" y="9" width="13" height="8" rx="0.8" />
                        <line x1="10" y1="12" x2="18" y2="12" />
                      </g>
                      <path className={styles.folderFront} d="M4.5 11.5H23.5V20.5A1.5 1.5 0 0 1 22 22H6A1.5 1.5 0 0 1 4.5 20.5Z" />
                    </svg>
                  )}

                  {/* 02 Demos — Bouton Play (▶) dans une couronne crantée à inertie */}
                  {id === "demos" && (
                    <svg viewBox="0 0 28 28" className={styles.svg} aria-hidden="true">
                      <g ref={dialRingRef} className={styles.dialRing}>
                        <circle cx="14" cy="14" r="9.6" strokeDasharray="3.4 2.6" />
                      </g>
                      <path className={styles.playTri} d="M11.6 10.2L18.2 14L11.6 17.8Z" />
                    </svg>
                  )}

                  {/* 03 Notes — Feuille à lignes qui se dessinent (conservée) */}
                  {id === "notes" && (
                    <svg viewBox="0 0 28 28" className={styles.svg} aria-hidden="true">
                      <rect className={styles.noteFrame} x="6" y="4.5" width="16" height="19" rx="1.5" />
                      <line className={styles.noteLine1} x1="9.5" y1="10" x2="18.5" y2="10" />
                      <line className={styles.noteLine2} x1="9.5" y1="14" x2="17" y2="14" />
                      <line className={styles.noteLine3} x1="9.5" y1="18" x2="15" y2="18" />
                    </svg>
                  )}

                  {/* 04 Now — Horloge de précision avec trotteuse rouge */}
                  {id === "now" && (
                    <svg viewBox="0 0 28 28" className={styles.svg} aria-hidden="true">
                      <circle className={styles.clockPing} cx="14" cy="14" r="6" />
                      <circle className={styles.clockFace} cx="14" cy="14" r="9.6" />
                      <line className={styles.clockTick} x1="14" y1="4.8" x2="14" y2="6.4" />
                      <line className={styles.clockTick} x1="14" y1="21.6" x2="14" y2="23.2" />
                      <line className={styles.clockTick} x1="4.8" y1="14" x2="6.4" y2="14" />
                      <line className={styles.clockTick} x1="21.6" y1="14" x2="23.2" y2="14" />
                      <line className={styles.clockHour} x1="14" y1="14" x2="18.2" y2="14" />
                      <line className={styles.clockSec} x1="14" y1="14" x2="14" y2="7.2" />
                      <circle className={styles.clockPivot} cx="14" cy="14" r="1.5" />
                    </svg>
                  )}

                  {/* 05 Services — Mallette d'atelier (Work together) */}
                  {id === "services" && (
                    <svg viewBox="0 0 28 28" className={styles.svg} aria-hidden="true">
                      <path className={styles.caseHandle} d="M10.5 9.5V7.5A1.5 1.5 0 0 1 12 6H16A1.5 1.5 0 0 1 17.5 7.5V9.5" />
                      <rect className={styles.caseBody} x="4.5" y="9.5" width="19" height="12.5" rx="1.6" />
                      <line className={styles.caseSeam} x1="4.5" y1="15" x2="23.5" y2="15" />
                      <rect className={styles.caseClasp} x="12.5" y="13.5" width="3" height="3" rx="0.5" />
                    </svg>
                  )}

                  {/* 06 About — Silhouette portrait dans un cadre viseur */}
                  {id === "about" && (
                    <svg viewBox="0 0 28 28" className={styles.svg} aria-hidden="true">
                      <path className={styles.frameCornerTL} d="M5.5 9V5.5H9" />
                      <path className={styles.frameCornerTR} d="M19 5.5H22.5V9" />
                      <path className={styles.frameCornerBL} d="M5.5 19V22.5H9" />
                      <path className={styles.frameCornerBR} d="M19 22.5H22.5V19" />
                      <g className={styles.person}>
                        <circle className={styles.personHead} cx="14" cy="11.2" r="3" />
                        <path className={styles.personBody} d="M8.5 21.5A5.5 5.5 0 0 1 19.5 21.5" />
                      </g>
                    </svg>
                  )}

                  {/* 07 Contact / Réseaux — Ondes signal (conservée) */}
                  {id === "contact" && (
                    <svg viewBox="0 0 28 28" className={styles.svg} aria-hidden="true">
                      <circle className={styles.sigCore} cx="8.5" cy="19.5" r="2.1" />
                      <path className={styles.sigArc1} d="M8.5 13.5A6 6 0 0 1 14.5 19.5" />
                      <path className={styles.sigArc2} d="M8.5 9A10.5 10.5 0 0 1 19 19.5" />
                      <path className={styles.sigArc3} d="M8.5 4.5A15 15 0 0 1 23.5 19.5" />
                    </svg>
                  )}
                </span>

                <span className={styles.tip} aria-hidden="true">
                  <span className={styles.tipNum}>{num}</span>
                  {label}
                </span>
                <span className={styles.activeLed} aria-hidden="true" />
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          className={`${styles.cell} ${styles.langCell}`}
          aria-label={lang === "en" ? "Passer en français" : "Switch to English"}
          onMouseEnter={() => handleEnter("lang")}
          onMouseLeave={() => handleLeave("lang")}
          onClick={handleLangClick}
        >
          <span
            className={styles.flap}
            key={`lang-${clicked.lang ?? 0}`}
            data-flip={(clicked.lang ?? 0) > 0 ? "1" : "0"}
          >
            <span className={styles.flapSplit} />
            <span className={styles.flapText}>{lang.toUpperCase()}</span>
          </span>
          <span className={styles.tip} aria-hidden="true">
            {lang === "en" ? "FR" : "EN"}
          </span>
        </button>
      </div>

      <div className={styles.readout} aria-live="polite">
        <span className={styles.serial}>4RK—01</span>
        <span className={styles.readoutVal}>
          {hovered && hovered !== "lang"
            ? NAV_LABELS[hovered][lang]
            : tapNotice ?? NAV_LABELS[active][lang]}
        </span>
      </div>
    </header>
  );
}
