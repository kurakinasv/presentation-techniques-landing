"use client";

import { useRef } from "react";
import { motion, useTransform, type MotionStyle } from "motion/react";
import { usePinnedScroll, useReveal } from "@/lib/usePinnedScroll";
import styles from "./InversionTechnique.module.scss";

const PLANS = [
  {
    name: "Старт",
    price: "0\u00A0₽",
    features: ["1\u00A0курс", "без сертификата"],
  },
  {
    name: "Про",
    price: "990\u00A0₽",
    features: ["все курсы", "сертификат"],
    featured: true,
  },
  {
    name: "Команда",
    price: "2\u00A0490\u00A0₽",
    features: ["до\u00A010\u00A0человек", "отчёты"],
  },
];

export function InversionTechnique() {
  const articleRef = useRef<HTMLElement>(null);
  const { progress, isStatic } = usePinnedScroll(articleRef);

  // The text first, then the plans one after another, then the featured plan turns over
  const header = useReveal(progress, [0.05, 0.2]);
  const plans = [
    useReveal(progress, [0.2, 0.32]),
    useReveal(progress, [0.27, 0.39]),
    useReveal(progress, [0.34, 0.46]),
  ];
  // 0 — the featured plan looks like the others, 1 — it is inverted
  const inverse = useTransform(progress, [0.5, 0.8], [0, 1]);
  const scale = useTransform(inverse, [0, 1], [0.88, 1]);

  return (
    <article
      ref={articleRef}
      className={styles.inversion}
      data-static={isStatic || undefined}
    >
      <div className={styles.stage}>
        <div className={styles.layout}>
          <motion.div
            className={styles.header}
            style={isStatic ? undefined : header}
          >
            <h3 className={styles.title}>Инверсия</h3>
            <p className={styles.description}>
              Поменяйте местами цвет фона и&nbsp;текста у&nbsp;одного
              блока&nbsp;— и&nbsp;он выделится среди похожих. Так показывают
              рекомендуемый тариф или главный вывод.
            </p>
          </motion.div>
          <div className={styles.plans}>
            {PLANS.map(({ name, price, features, featured }, index) => {
              const reveal = plans[index];
              return (
                <motion.div
                  key={name}
                  className={
                    featured ? `${styles.plan} ${styles.featured}` : styles.plan
                  }
                  style={
                    isStatic
                      ? undefined
                      : featured
                        ? ({
                            ...reveal,
                            "--inverse": inverse,
                            scale,
                          } as MotionStyle)
                        : reveal
                  }
                >
                  {featured && <span className={styles.badge}>Популярный</span>}
                  <span className={styles.name}>{name}</span>
                  <span className={styles.price}>{price}</span>
                  <span className={styles.features}>
                    {features[0]}
                    <br />
                    {features[1]}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </article>
  );
}
