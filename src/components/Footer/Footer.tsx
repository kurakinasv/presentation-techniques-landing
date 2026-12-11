import { ANCHORS, href } from "@/lib/anchors";
import styles from "./Footer.module.scss";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.name}>Приёмы эффективной презентации</p>
        <a className={styles.link} href={href(ANCHORS.choice)}>
          Вернуться к&nbsp;выбору
        </a>
      </div>
    </footer>
  );
}
