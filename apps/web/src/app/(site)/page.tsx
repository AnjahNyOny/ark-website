import Link from "next/link";
import { Wordmark } from "@ark/ui";
import styles from "./page.module.css";

export default function Home() {
  return (
    <section className={styles.hero}>
      <h1 className={styles.mark}>
        <Wordmark />
      </h1>
      <p className={styles.tag}>Built in silence.</p>
      <p className={styles.status}>
        <i className={styles.dot} aria-hidden="true" />
        v2 — under construction
      </p>
      <div className={styles.labLinks}>
        <Link href="/lab">Design Lab →</Link>
        <Link href="/lab/a">A · Instrument</Link>
        <Link href="/lab/b">B · Craft</Link>
        <Link href="/lab/c">C · Silence</Link>
      </div>
    </section>
  );
}
