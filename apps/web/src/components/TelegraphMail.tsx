"use client";

import { useState } from "react";
import { COPY, type Lang } from "@/lib/i18n";
import styles from "./TelegraphMail.module.css";

interface Props {
  lang: Lang;
}

export function TelegraphMail({ lang }: Props) {
  const [copied, setCopied] = useState(false);

  const copyMail = async () => {
    try {
      await navigator.clipboard.writeText("contact@4rk.app");
    } catch {
      /* fallback silencieux */
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <button type="button" className={styles.mailBtn} onClick={copyMail}>
      <span>contact@4rk.app</span>
      <span className={styles.mailHint}>
        {copied ? COPY.sections.contact.copied[lang] : COPY.sections.contact.copyHint[lang]}
      </span>
    </button>
  );
}
