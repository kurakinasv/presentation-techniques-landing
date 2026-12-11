"use client";

import { useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { usePinnedScroll, useReveal } from "@/lib/usePinnedScroll";
import styles from "./TextOverloadMistake.module.scss";

// Stacks combining marks on the letters, heavier towards the end: the text falls apart
// the way it does for a listener trying to read it at the same time.
// Seeded, so the server and the client render the same string
function zalgo(text: string) {
  let seed = 7;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  return [...text]
    .map((char, index) => {
      if (/\s/.test(char)) return char;
      const count = Math.round((index / text.length) * 5 * random());
      const marks = Array.from({ length: count }, () =>
        String.fromCharCode(0x300 + Math.floor(random() * 0x70)),
      );
      return char + marks.join("");
    })
    .join("");
}

const NOISE = zalgo(
  "В\u00A0следующем квартале планируется масштабировать успешные инструменты и\u00A0расширить географию продаж, а\u00A0также продолжить работу над ассортиментом и\u00A0качеством сервиса. Помимо этого, в\u00A0отчётном периоде команда провела серию мероприятий по\u00A0повышению узнаваемости бренда и\u00A0вовлечённости аудитории.",
);

type Metric = "revenue" | "leads" | "conversion";

type MetricProps = {
  metric: Metric;
  shown: Set<Metric>;
  onToggle: (metric: Metric) => void;
  children: ReactNode;
};

// A figure buried in the paragraph; pressing it brings it into the concise slide
function MetricButton({ metric, shown, onToggle, children }: MetricProps) {
  return (
    <button
      type="button"
      className={styles.metric}
      aria-pressed={shown.has(metric)}
      onClick={() => onToggle(metric)}
    >
      {children}
    </button>
  );
}

type RevealProps = {
  metric: Metric;
  shown: Set<Metric>;
  className: string;
  children: ReactNode;
};

function MetricReveal({ metric, shown, className, children }: RevealProps) {
  const isShown = shown.has(metric);
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={false}
      animate={{ opacity: isShown ? 1 : 0, y: isShown ? 0 : 12 }}
      transition={{ duration: reduceMotion ? 0 : 0.3, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

export function TextOverloadMistake() {
  const articleRef = useRef<HTMLElement>(null);
  const { progress, isStatic } = usePinnedScroll(articleRef);

  // The text first, then the overloaded slide, then the fixed one
  const text = useReveal(progress, [0.05, 0.2]);
  const before = useReveal(progress, [0.2, 0.4]);
  const after = useReveal(progress, [0.4, 0.6]);

  const [shown, setShown] = useState<Set<Metric>>(new Set());
  function toggle(metric: Metric) {
    setShown((current) => {
      const next = new Set(current);
      if (!next.delete(metric)) next.add(metric);
      return next;
    });
  }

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
                  и&nbsp;запуску email-рассылки количество заявок выросло{" "}
                  <MetricButton metric="leads" shown={shown} onToggle={toggle}>
                    в&nbsp;2&nbsp;раза
                  </MetricButton>{" "}
                  по&nbsp;сравнению со&nbsp;вторым кварталом, а&nbsp;конверсия
                  из&nbsp;заявки в&nbsp;покупку достигла{" "}
                  <MetricButton
                    metric="conversion"
                    shown={shown}
                    onToggle={toggle}
                  >
                    4%
                  </MetricButton>
                  . В&nbsp;результате выручка выросла{" "}
                  <MetricButton
                    metric="revenue"
                    shown={shown}
                    onToggle={toggle}
                  >
                    на&nbsp;38%
                  </MetricButton>
                  , что превышает плановые показатели. Отдельно стоит отметить
                  рост повторных покупок и&nbsp;снижение доли возвратов.{" "}
                  <span aria-hidden="true">{NOISE}</span>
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
                <MetricReveal
                  metric="revenue"
                  shown={shown}
                  className={styles.main}
                >
                  <span className={styles.figure}>+38%</span>
                  <span className={styles.figureCaption}>
                    выручка за&nbsp;квартал
                  </span>
                </MetricReveal>
                <div className={styles.facts}>
                  <MetricReveal
                    metric="leads"
                    shown={shown}
                    className={styles.fact}
                  >
                    <span className={styles.factValue}>×2</span>
                    <span className={styles.factCaption}>заявки</span>
                  </MetricReveal>
                  <MetricReveal
                    metric="conversion"
                    shown={shown}
                    className={styles.fact}
                  >
                    <span className={styles.factValue}>4%</span>
                    <span className={styles.factCaption}>конверсия</span>
                  </MetricReveal>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </article>
  );
}
