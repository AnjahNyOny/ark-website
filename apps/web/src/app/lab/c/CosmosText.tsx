"use client";

import { useEffect, useRef, useState } from "react";
import { COPY, type Lang } from "../data";
import styles from "./page.module.css";

interface Props {
  lang: Lang;
}

/**
 * Traitement typographique inspiré de Cosmos.so :
 * Le manifeste s'illumine mot par mot au fil du scroll, passant d'une pierre feutrée
 * au blanc cassé lumineux, avec les mots-clés soulignés en sable et un unique point rouge Ark.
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
                const isSand =
                  /^(silence|build\.|construis\.|holds|tient|built\.|bâti\.)$/i.test(word);

                // Sépare le tout dernier point pour l'accent rouge unique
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
  );
}
