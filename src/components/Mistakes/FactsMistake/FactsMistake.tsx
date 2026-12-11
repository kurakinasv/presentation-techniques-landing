"use client";

import { useRef } from "react";
import { motion, useTransform, type MotionValue } from "motion/react";
import { usePinnedScroll, useReveal } from "@/lib/usePinnedScroll";
import styles from "./FactsMistake.module.scss";

const FACTS = [
  "Сирены пели у\u00A0скал",
  "Пенелопа ткала и\u00A0распускала саван",
  "Полифем остался без\u00A0глаза",
  "Деревянный конь у\u00A0ворот",
  "20\u00A0лет вдали от\u00A0дома",
  "Лук, который никто не\u00A0мог натянуть",
];

// The last step is the point Б the story leads to
const STEPS = [
  "Уплыл на\u00A0Троянскую войну",
  "Придумал деревянного коня",
  "Ослепил циклопа",
  "Проплыл мимо сирен",
  "Через 20\u00A0лет вернулся домой",
];
const STEPS_START = 0.5;
const STEP_LENGTH = 0.08;

type StepProps = {
  text: string;
  index: number;
  progress: MotionValue<number>;
  isStatic: boolean;
};

function Step({ text, index, progress, isStatic }: StepProps) {
  const start = STEPS_START + index * STEP_LENGTH;
  const reveal = useReveal(progress, [start, start + STEP_LENGTH]);

  return (
    <motion.li
      className={styles.step}
      data-final={index === STEPS.length - 1 || undefined}
      style={isStatic ? undefined : reveal}
    >
      <span className={styles.dot} />
      <p className={styles.stepText}>{text}</p>
    </motion.li>
  );
}

export function FactsMistake() {
  const articleRef = useRef<HTMLElement>(null);
  const { progress, isStatic } = usePinnedScroll(articleRef);

  // The text, then the scattered facts, then the story: the line runs from А to Б and the steps appear along it
  const text = useReveal(progress, [0.03, 0.13]);
  const before = useReveal(progress, [0.15, 0.27]);
  const after = useReveal(progress, [0.29, 0.37]);
  const line = useTransform(progress, [0.37, 0.5], [0, 1]);

  return (
    <article
      ref={articleRef}
      className={styles.facts}
      data-static={isStatic || undefined}
    >
      <div className={styles.stage}>
        <div className={styles.layout}>
          <motion.div
            className={styles.header}
            style={isStatic ? undefined : text}
          >
            <h3 className={styles.title}>Набор фактов вместо истории</h3>
            <p className={styles.description}>
              Разрозненные факты трудно запомнить. Выстройте их
              в&nbsp;историю&nbsp;— из&nbsp;точки А&nbsp;в&nbsp;точку Б, когда
              каждый шаг следует из&nbsp;предыдущего.
            </p>
          </motion.div>
          <div className={styles.slide}>
            <motion.div
              className={styles.part}
              style={isStatic ? undefined : before}
            >
              <span className={styles.label} data-kind="before">
                Было
              </span>
              <ul className={styles.list}>
                {FACTS.map((fact) => (
                  <li key={fact}>{fact}</li>
                ))}
              </ul>
            </motion.div>
            <motion.div
              className={`${styles.part} ${styles.story}`}
              style={isStatic ? undefined : after}
            >
              <span className={styles.label} data-kind="after">
                Стало
              </span>
              <div className={styles.timeline}>
                <motion.span
                  className={styles.line}
                  style={isStatic ? undefined : { scaleX: line }}
                />
                <span className={styles.point}>А</span>
                <ol className={styles.steps}>
                  {STEPS.map((step, index) => (
                    <Step
                      key={step}
                      text={step}
                      index={index}
                      progress={progress}
                      isStatic={isStatic}
                    />
                  ))}
                </ol>
                <span className={styles.point}>Б</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </article>
  );
}
