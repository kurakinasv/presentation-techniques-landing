"use client";

import { useRef } from "react";
import { motion } from "motion/react";
import { usePinnedScroll, useReveal } from "@/lib/usePinnedScroll";
import styles from "./HierarchyTechnique.module.scss";

export function HierarchyTechnique() {
  const articleRef = useRef<HTMLElement>(null);
  const { progress, isStatic } = usePinnedScroll(articleRef);

  // The text first, then the cards one after another
  const header = useReveal(progress, [0.05, 0.25]);
  const before = useReveal(progress, [0.25, 0.45]);
  const arrow = useReveal(progress, [0.4, 0.55]);
  const after = useReveal(progress, [0.5, 0.7]);

  return (
    <article
      ref={articleRef}
      className={styles.hierarchy}
      data-static={isStatic || undefined}
    >
      <div className={styles.stage}>
        <div className={styles.layout}>
          <motion.div
            className={styles.header}
            style={isStatic ? undefined : header}
          >
            <h3 className={styles.title}>Визуальная иерархия</h3>
            <p className={styles.description}>
              Размер, насыщенность и&nbsp;цвет задают порядок чтения: название,
              цена, детали. Когда все строки одинаковые, глазу
              не&nbsp;за&nbsp;что зацепиться.
            </p>
          </motion.div>
          <div className={styles.comparison}>
            <motion.div
              className={styles.variant}
              style={isStatic ? undefined : before}
            >
              <span className={styles.label} data-kind="before">
                Было
              </span>
              <div className={styles.card}>
                <span>Новый тариф</span>
                <span>990&nbsp;₽ в&nbsp;месяц</span>
                <span>
                  Безлимитный доступ ко&nbsp;всем курсам и&nbsp;вебинарам
                </span>
              </div>
            </motion.div>
            <motion.svg
              className={styles.arrow}
              style={isStatic ? undefined : arrow}
              width="56"
              height="56"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M4 12h15M13 6l6 6-6 6" />
            </motion.svg>
            <motion.div
              className={styles.variant}
              style={isStatic ? undefined : after}
            >
              <span className={styles.label} data-kind="after">
                Стало
              </span>
              <div className={`${styles.card} ${styles.ranked}`}>
                <span className={styles.name}>Новый тариф</span>
                <span className={styles.price}>
                  990&nbsp;₽&nbsp;/&nbsp;месяц
                </span>
                <span className={styles.details}>
                  Безлимитный доступ ко&nbsp;всем курсам и&nbsp;вебинарам
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </article>
  );
}
