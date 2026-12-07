"use client";

import { useEffect, useRef, useState } from "react";
import { DEFAULT_SITE_COPY, type SiteCopyData } from "@ark/db/site-copy";
import type { Lang } from "@/lib/i18n";
import styles from "./CosmosHero.module.css";

type WhisperKey = "software" | "interfaces" | "silence";
const WHISPER_ORDER: WhisperKey[] = ["software", "interfaces", "silence"];

interface Props {
  lang: Lang;
  settings?: SiteCopyData;
}

interface ParsedSegment {
  text: string;
  whisper?: WhisperKey;
}

/**
 * Parse une phrase avec marqueurs `[mot]` en segments de texte et mots-clés interactifs.
 * Si la phrase se termine par un point `.`, sépare ce point pour le rendre en rouge Ark.
 */
export function parseHeroStatement(raw: string): { segments: ParsedSegment[]; hasTrailingPeriod: boolean } {
  const trimmed = raw.trim();
  const hasTrailingPeriod = trimmed.endsWith(".");
  const body = hasTrailingPeriod ? trimmed.slice(0, -1) : trimmed;

  const segments: ParsedSegment[] = [];
  const regex = /\[([^\]]+)\]/g;
  let lastIndex = 0;
  let keywordCount = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(body)) !== null) {
    if (match.index > lastIndex) {
      segments.push({ text: body.slice(lastIndex, match.index) });
    }
    const word = match[1] ?? "";
    const whisper = WHISPER_ORDER[keywordCount % WHISPER_ORDER.length];
    keywordCount += 1;
    segments.push({ text: word, whisper });
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < body.length) {
    segments.push({ text: body.slice(lastIndex) });
  }

  return { segments, hasTrailingPeriod };
}

/**
 * Hero issu de Direction C (Cosmos) :
 * Typographie sculpturale avec mots-clés interactifs révélant des fragments visuels flottants.
 */
export function CosmosHero({ lang, settings = DEFAULT_SITE_COPY }: Props) {
  const [whisper, setWhisper] = useState<WhisperKey | null>(null);
  const { segments, hasTrailingPeriod } = parseHeroStatement(settings.hero.statement[lang]);
  const [label0, label1, label2] = settings.hero.floatLabels;

  return (
    <section className={styles.hero}>
      <div className={styles.heroInner}>
        <p className={styles.eyebrow}>
          <span>{settings.brand.eyebrow[lang]}</span>
          <span>{settings.brand.estLabel}</span>
        </p>

        <h1 className={styles.statement}>
          {segments.map((seg, idx) =>
            seg.whisper ? (
              <span
                key={idx}
                className={styles.keyword}
                onMouseEnter={() => setWhisper(seg.whisper ?? null)}
                onMouseLeave={() => setWhisper(null)}
              >
                {seg.text}
              </span>
            ) : (
              <span key={idx}>{seg.text}</span>
            ),
          )}
          {hasTrailingPeriod && <span className={styles.redPeriod}>.</span>}
        </h1>

        <p className={styles.whisperHint}>{settings.hero.whisperHint[lang]}</p>
      </div>

      <div className={`${styles.floatCard} ${whisper ? styles.floatVisible : ""}`} aria-hidden="true">
        <span className={styles.floatMeta}>
          {whisper === "software" && label0}
          {whisper === "interfaces" && label1}
          {whisper === "silence" && label2}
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
export function CosmosManifesto({ lang, settings = DEFAULT_SITE_COPY }: Props) {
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

  const lines = settings.manifesto[lang];
  const sandSet = new Set(settings.manifesto.sandWords.map((w) => w.toLowerCase()));
  const allWords = lines.join(" ").split(/\s+/).filter(Boolean);
  const total = Math.max(1, allWords.length);
  let cursor = 0;

  return (
    <section className={styles.manifestoBand}>
      <div ref={ref} className={styles.manifestoWrap}>
        <p className={styles.manifesto}>
          {lines.map((line, lIdx) => {
            const words = line.split(/\s+/).filter(Boolean);
            return (
              <span key={lIdx} className={styles.manifestoLine}>
                {words.map((word, wIdx) => {
                  const index = cursor++;
                  const threshold = index / total;
                  const lit = Math.max(0, Math.min(1, (progress - threshold * 0.82) / 0.2));
                  const isLast = lIdx === lines.length - 1 && wIdx === words.length - 1;
                  const normalized = word.replace(/[.,!?;:]+$/g, "").toLowerCase();
                  const isSand = sandSet.has(normalized);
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
