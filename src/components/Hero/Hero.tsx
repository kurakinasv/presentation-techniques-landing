import { ANCHORS, href } from "@/lib/anchors";
import styles from "./Hero.module.scss";

export function Hero() {
  return (
    <section id={ANCHORS.top} className={styles.hero} aria-label="Обложка">
      <div className={styles.inner}>
        <div className={styles.headline}>
          <h1 className={styles.title}>
            Приёмы
            <br />
            эффективной
            <br />
            презентации
          </h1>
          <p className={styles.lead}>Пять приёмов и&nbsp;пять ошибок с&nbsp;иллюстрациями</p>
        </div>
        <a
          className={styles.scrollCue}
          href={href(ANCHORS.choice)}
          aria-label="Перейти к выбору раздела"
        >
          <svg className={styles.arrow} width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 4v15M6 13l6 6 6-6" />
          </svg>
        </a>
      </div>
    </section>
  );
}
