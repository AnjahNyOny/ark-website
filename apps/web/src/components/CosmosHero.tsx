"use client";

import { useEffect, useRef, useState } from "react";
import { COPY, type Lang } from "@/lib/i18n";
import styles from "./CosmosHero.module.css";

type WhisperKey = "software" | "interfaces" | "silence";

interface Props {
  lang: Lang;
}

/**
 * Hero issu de Direction C (Cosmos) :
 * Typographie sculpturale avec mots-clés interactifs révélant des fragments visuels flottants.
 */
export function CosmosHero({ lang }: Props) {
  const [whisper, setWhisper] = useState<WhisperKey | null>(null);

  return (
    <section className={styles.hero}>
      <div className={styles.heroInner}>
        <p className={styles.eyebrow}>
          <span>{COPY.eyebrow[lang]}</span>
          <span>EST. 2026</span>
        </p>

        <h1 className={styles.statement}>
          {lang === "en" ? (
            <>
              Shaping{" "}
              <span
                className={styles.keyword}
                onMouseEnter={() => setWhisper("software")}
                onMouseLeave={() => setWhisper(null)}
              >
                software
              </span>
              ,{" "}
              <span
                className={styles.keyword}
                onMouseEnter={() => setWhisper("interfaces")}
                onMouseLeave={() => setWhisper(null)}
              >
                interfaces
              </span>
              , and living tools — built in{" "}
              <span
                className={styles.keyword}
                onMouseEnter={() => setWhisper("silence")}
                onMouseLeave={() => setWhisper(null)}
              >
                silence
              </span>
              <span className={styles.redPeriod}>.</span>
            </>
          ) : (
            <>
              Façonner des{" "}
              <span
                className={styles.keyword}
                onMouseEnter={() => setWhisper("software")}
                onMouseLeave={() => setWhisper(null)}
              >
                logiciels
              </span>
              , des{" "}
              <span
                className={styles.keyword}
                onMouseEnter={() => setWhisper("interfaces")}
                onMouseLeave={() => setWhisper(null)}
              >
                interfaces
              </span>{" "}
              et des outils vivants — construits en{" "}
              <span
                className={styles.keyword}
                onMouseEnter={() => setWhisper("silence")}
                onMouseLeave={() => setWhisper(null)}
              >
                silence
              </span>
              <span className={styles.redPeriod}>.</span>
            </>
          )}
        </h1>

        <p className={styles.whisperHint}>{COPY.whisperHint[lang]}</p>
      </div>

      <div className={`${styles.floatCard} ${whisper ? styles.floatVisible : ""}`} aria-hidden="true">
        <span className={styles.floatMeta}>
          {whisper === "software" && "01 · SYSTEMS & ENGINE"}
          {whisper === "interfaces" && "02 · TACTILE FORM"}
          {whisper === "silence" && "03 · MISSING KEYSTONE"}
        </span>
        <svg viewBox="0 0 200 120">
          {whisper === "software" && (
            <>
              <rect x="28" y="24" width="144" height="72" rx="4" />
              <line x1="28" y1="44" x2="172" y2="44" />
              <line x1="50" y1="62" x2="118" y2="62" stroke="#D6C7AE" />
              <line x1="50" y1="76" x2="146" y2="76" />
            </>
          )}
          {whisper === "interfaces" && (
            <>
              <circle cx="100" cy="60" r="38" />
              <circle cx="100" cy="60" r="22" stroke="#D6C7AE" />
              <line x1="42" y1="60" x2="158" y2="60" strokeDasharray="2 5" />
            </>
          )}
          {(!whisper || whisper === "silence") && (
            <>
              <path d="M56 106V60A44 44 0 0 1 95 16.5" stroke="#D6C7AE" />
              <path d="M144 106V60A44 44 0 0 0 105 16.5" stroke="#D6C7AE" />
              <line x1="100" y1="8" x2="100" y2="108" strokeDasharray="2 5" />
            </>
          )}
        </svg>
      </div>
    </section>
  );
}

/**
 * Manifeste illuminé mot par mot au fil du scroll (Cosmos).
 */
export function CosmosManifesto({ lang }: Props) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0.28);

  useEffect(() => {
    const update = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const start = vh * 0.85;
      const end = vh * 0.22;
      const raw = (start - r.top) / (start - end + r.height * 0.35);
      setProgress(Math.max(0.12, Math.min(1, raw)));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const lines = COPY.manifesto[lang];
  const allWords = lines.join(" ").split(" ");
  const total = allWords.length;
  let cursor = 0;

  return (
    <section className={styles.manifestoBand}>
      <div ref={ref} className={styles.manifestoWrap}>
        <p className={styles.manifesto}>
          {lines.map((line, lIdx) => {
            const words = line.split(" ");
            return (
              <span key={lIdx} className={styles.manifestoLine}>
                {words.map((word, wIdx) => {
                  const index = cursor++;
                  const threshold = index / total;
                  const lit = Math.max(0, Math.min(1, (progress - threshold * 0.82) / 0.2));
                  const isLast = lIdx === lines.length - 1 && wIdx === words.length - 1;
                  const isSand = /^(silence|build\.|construis\.|holds|tient|built\.|bâti\.)$/i.test(word);
                  const cleanWord = isLast && word.endsWith(".") ? word.slice(0, -1) : word;
                  return (
                    <span
                      key={`${lIdx}-${wIdx}`}
                      className={`${styles.word} ${isSand ? styles.wordSand : ""}`}
                      style={{
                        opacity: 0.16 + lit * 0.84,
                        filter: `blur(${((1 - lit) * 1.4).toFixed(2)}px)`,
                      }}
                    >
                      {cleanWord}
                      {isLast && <span className={styles.redPeriod}>.</span>}{" "}
                    </span>
                  );
                })}
              </span>
            );
          })}
        </p>
      </div>
    </section>
  );
}
