"use client";

import { useState } from "react";
import { COPY, type Lang } from "@/lib/i18n";
import styles from "./TelegraphMail.module.css";

interface Props {
  lang: Lang;
  email?: string;
  copiedLabel?: string;
  copyHintLabel?: string;
}

export function TelegraphMail({
  lang,
  email = "contact@4rk.app",
  copiedLabel,
  copyHintLabel,
}: Props) {
  const [copied, setCopied] = useState(false);

  const copyMail = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      /* fallback silencieux */
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <button type="button" className={styles.mailBtn} onClick={copyMail}>
      <span>{email}</span>
      <span className={styles.mailHint}>
        {copied
          ? (copiedLabel ?? COPY.sections.contact.copied[lang])
          : (copyHintLabel ?? COPY.sections.contact.copyHint[lang])}
      </span>
    </button>
  );
}
