"use client";

import { useRef } from "react";
import { motion } from "motion/react";
import { usePinnedScroll, useReveal } from "@/lib/usePinnedScroll";
import styles from "./TextOverloadMistake.module.scss";

export function TextOverloadMistake() {
  const articleRef = useRef<HTMLElement>(null);
  const { progress, isStatic } = usePinnedScroll(articleRef);

  // The text first, then the overloaded slide, then the fixed one
  const text = useReveal(progress, [0.05, 0.2]);
  const before = useReveal(progress, [0.2, 0.4]);
  const after = useReveal(progress, [0.4, 0.6]);

  return (
    <article
      ref={articleRef}
      className={styles.overload}
      data-static={isStatic || undefined}
    >
      <div className={styles.stage}>
        <div className={styles.layout}>
          <motion.div
            className={styles.text}
            style={isStatic ? undefined : text}
          >
            <h3 className={styles.title}>Перегруз текстом</h3>
            <p className={styles.description}>
              Абзац на&nbsp;слайде никто не&nbsp;дочитает: зритель либо читает,
              либо слушает. Оставьте цифры и&nbsp;короткие подписи,
              а&nbsp;пояснения скажите вслух.
            </p>
          </motion.div>
          <div className={styles.examples}>
            <motion.div
              className={styles.example}
              style={isStatic ? undefined : before}
            >
              <span className={styles.label} data-kind="before">
                Было
              </span>
              <div className={`${styles.slide} ${styles.wordy}`}>
                <p className={styles.slideTitle}>Итоги квартала</p>
                <p className={styles.paragraph}>
                  В&nbsp;третьем квартале компания продолжила работу
                  по&nbsp;всем ключевым направлениям. Благодаря обновлению сайта
                  и&nbsp;запуску email-рассылки количество заявок выросло
                  в&nbsp;2&nbsp;раза по&nbsp;сравнению со&nbsp;вторым кварталом,
                  а&nbsp;конверсия из&nbsp;заявки в&nbsp;покупку достигла 4%.
                  В&nbsp;результате выручка выросла на&nbsp;38%, что превышает
                  плановые показатели. Отдельно стоит отметить рост повторных
                  покупок и&nbsp;снижение доли возвратов. В&nbsp;следующем
                  квартале планируется масштабировать успешные инструменты
                  и&nbsp;расширить географию продаж, а&nbsp;также продолжить
                  работу над ассортиментом и&nbsp;качеством сервиса.
                </p>
              </div>
            </motion.div>
            <motion.div
              className={styles.example}
              style={isStatic ? undefined : after}
            >
              <span className={styles.label} data-kind="after">
                Стало
              </span>
              <div className={`${styles.slide} ${styles.concise}`}>
                <div className={styles.main}>
                  <span className={styles.figure}>+38%</span>
                  <span className={styles.figureCaption}>
                    выручка за&nbsp;квартал
                  </span>
                </div>
                <div className={styles.facts}>
                  <div className={styles.fact}>
                    <span className={styles.factValue}>×2</span>
                    <span className={styles.factCaption}>заявки</span>
                  </div>
                  <div className={styles.fact}>
                    <span className={styles.factValue}>4%</span>
                    <span className={styles.factCaption}>конверсия</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </article>
  );
}
