"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { NAV_LABELS, NAV_ORDER, type Lang, type NavId } from "@/lib/i18n";
import styles from "./KineticIconHeader.module.css";

interface Props {
  lang: Lang;
}

/**
 * Header officiel 4rk.app v2 (issu de Direction A) :
 * - 100 % icônes sans texte dans la barre, inspiré de Teenage Engineering.
 * - Desktop (hover: hover) : chaque icône possède une animation unique au survol ET au clic.
 * - Mobile / tactile : aucun effet hover collant, déclenchement strictement au clic/tap.
 * - Ventilateur (Démos) animé en physique réelle d'inertie (RAF) + turbo au clic.
 * - Volet mécanique split-flap pour basculer /en ↔ /fr en conservant la page courante.
 */
export function KineticIconHeader({ lang }: Props) {
  const pathname = usePathname() || `/${lang}`;
  const router = useRouter();

  const [clicked, setClicked] = useState<Partial<Record<NavId | "lang", number>>>({});
  const [hovered, setHovered] = useState<NavId | "lang" | null>(null);
  const [tapNotice, setTapNotice] = useState<string | null>(null);

  // Détermine l'onglet actif à partir de l'URL
  const restPath = pathname.replace(/^\/(en|fr)(?=\/|$)/, "") || "/";
  const active: NavId =
    restPath === "/"
      ? "home"
      : (NAV_ORDER.find((n) => n.path && restPath.startsWith(n.path))?.id ?? "home");

  // Physique d'inertie réelle pour le ventilateur (Demos)
  const fanGroupRef = useRef<SVGGElement | null>(null);
  const fanState = useRef({ angle: 0, vel: 0, hovering: false, raf: 0 });

  useEffect(() => {
    let running = true;
    const step = () => {
      if (!running) return;
      const st = fanState.current;
      if (st.hovering) {
        st.vel += (9.5 - st.vel) * 0.08;
      } else {
        st.vel *= 0.955;
        if (st.vel < 0.04) st.vel = 0;
      }
      if (st.vel > 0) {
        st.angle = (st.angle + st.vel) % 360;
        if (fanGroupRef.current) {
          fanGroupRef.current.style.transform = `rotate(${st.angle.toFixed(2)}deg)`;
        }
      }
      st.raf = requestAnimationFrame(step);
    };
    fanState.current.raf = requestAnimationFrame(step);
    return () => {
      running = false;
      cancelAnimationFrame(fanState.current.raf);
    };
  }, []);

  const supportsHover = () =>
    typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const triggerClickAnim = (key: NavId | "lang") => {
    setClicked((prev) => ({ ...prev, [key]: (prev[key] ?? 0) + 1 }));
    if (key === "demos") {
      fanState.current.vel = Math.min(34, fanState.current.vel + 24);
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
    if (key === "demos") fanState.current.hovering = true;
  };

  const handleLeave = (key: NavId | "lang") => {
    if (!supportsHover()) return;
    setHovered((curr) => (curr === key ? null : curr));
    if (key === "demos") fanState.current.hovering = false;
  };

  const handleNavClick = (id: NavId, path: string) => {
    triggerClickAnim(id);
    const target = `/${lang}${path}`;
    if (pathname === target) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      // Petit délai imperceptible (110ms) pour laisser le cran mécanique au clic respirer avant transition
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
                  {id === "home" && (
                    <svg viewBox="0 0 28 28" className={styles.svg} aria-hidden="true">
                      <line className={styles.keystoneBeam} x1="14" y1="4" x2="14" y2="23" />
                      <path className={styles.archLeft} d="M6 23V13.4A8 8 0 0 1 12.6 5.5" />
                      <path className={styles.archRight} d="M22 23V13.4A8 8 0 0 0 15.4 5.5" />
                    </svg>
                  )}

                  {id === "projects" && (
                    <svg viewBox="0 0 28 28" className={styles.svg} aria-hidden="true">
                      <path className={styles.plateTop} d="M14 5L23 9.5L14 14L5 9.5Z" />
                      <path className={styles.plateMid} d="M5 14L14 18.5L23 14" />
                      <path className={styles.plateBot} d="M5 18.5L14 23L23 18.5" />
                    </svg>
                  )}

                  {id === "demos" && (
                    <svg viewBox="0 0 28 28" className={styles.svg} aria-hidden="true">
                      <circle className={styles.fanHousing} cx="14" cy="14" r="10.2" />
                      <g ref={fanGroupRef} className={styles.fanBlades}>
                        <path d="M14 14C14 10.2 15.8 6.8 18.2 6.8C19.8 6.8 19.6 9.5 17.4 11.4" />
                        <path d="M14 14C17.3 12.1 21.1 12.1 22.3 14.2C23.1 15.6 20.7 16.8 17.9 15.8" />
                        <path d="M14 14C17.3 15.9 19.2 19.2 18 21.3C17.2 22.7 15 21.2 14.4 18.3" />
                        <path d="M14 14C14 17.8 12.2 21.2 9.8 21.2C8.2 21.2 8.4 18.5 10.6 16.6" />
                        <path d="M14 14C10.7 15.9 6.9 15.9 5.7 13.8C4.9 12.4 7.3 11.2 10.1 12.2" />
                        <path d="M14 14C10.7 12.1 8.8 8.8 10 6.7C10.8 5.3 13 6.8 13.6 9.7" />
                      </g>
                      <circle className={styles.fanHub} cx="14" cy="14" r="2.1" />
                    </svg>
                  )}

                  {id === "notes" && (
                    <svg viewBox="0 0 28 28" className={styles.svg} aria-hidden="true">
                      <rect className={styles.noteFrame} x="6" y="4.5" width="16" height="19" rx="1.5" />
                      <line className={styles.noteLine1} x1="9.5" y1="10" x2="18.5" y2="10" />
                      <line className={styles.noteLine2} x1="9.5" y1="14" x2="17" y2="14" />
                      <line className={styles.noteLine3} x1="9.5" y1="18" x2="15" y2="18" />
                    </svg>
                  )}

                  {id === "now" && (
                    <svg viewBox="0 0 28 28" className={styles.svg} aria-hidden="true">
                      <circle className={styles.radarPing} cx="14" cy="14" r="5" />
                      <circle className={styles.radarRing} cx="14" cy="14" r="9.5" />
                      <line className={styles.radarSweep} x1="14" y1="14" x2="14" y2="6.5" />
                      <circle className={styles.radarDot} cx="14" cy="14" r="2" />
                    </svg>
                  )}

                  {id === "services" && (
                    <svg viewBox="0 0 28 28" className={styles.svg} aria-hidden="true">
                      <line className={styles.caliperRail} x1="4.5" y1="12" x2="23.5" y2="12" />
                      <line className={styles.caliperTick} x1="11" y1="10" x2="11" y2="12" />
                      <line className={styles.caliperTick} x1="15" y1="9.5" x2="15" y2="12" />
                      <line className={styles.caliperTick} x1="19" y1="10" x2="19" y2="12" />
                      <path className={styles.caliperFixed} d="M7.5 6.5V21.5L10 18V12" />
                      <g className={styles.caliperSlider}>
                        <path d="M13 8V21.5L15.5 18V8Z" />
                      </g>
                    </svg>
                  )}

                  {id === "about" && (
                    <svg viewBox="0 0 28 28" className={styles.svg} aria-hidden="true">
                      <circle className={styles.irisOuter} cx="14" cy="14" r="9.8" />
                      <g className={styles.irisBlades}>
                        <line x1="14" y1="5.5" x2="19.5" y2="13" />
                        <line x1="21.4" y1="9.8" x2="17" y2="18.2" />
                        <line x1="21.4" y1="18.2" x2="12" y2="18.8" />
                        <line x1="14" y1="22.5" x2="8.5" y2="15" />
                        <line x1="6.6" y1="18.2" x2="11" y2="9.8" />
                        <line x1="6.6" y1="9.8" x2="16" y2="9.2" />
                      </g>
                      <circle className={styles.irisCore} cx="14" cy="14" r="2.6" />
                    </svg>
                  )}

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
