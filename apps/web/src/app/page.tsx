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
    </section>
  );
}
