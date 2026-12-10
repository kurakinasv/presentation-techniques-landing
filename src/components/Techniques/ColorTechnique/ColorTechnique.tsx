"use client";

import { Fragment, useRef, type CSSProperties } from "react";
import {
  motion,
  useTransform,
  type MotionStyle,
  type MotionValue,
} from "motion/react";
import { usePinnedScroll, useReveal } from "@/lib/usePinnedScroll";
import styles from "./ColorTechnique.module.scss";

const SCALE_MAX = 80;
const TICKS = [0, 20, 40, 60, 80];
const BARS = [
  { label: "Только услышал", value: 10, tone: "red" },
  { label: "Услышал и\u00A0увидел картинку", value: 65, tone: "blue" },
];

const toPercent = (value: number) => `${(value / SCALE_MAX) * 100}%`;

type BarValueProps = {
  value: number;
  grow: MotionValue<number>;
  isStatic: boolean;
};

// Counts up from 0 as the bar grows
function BarValue({ value, grow, isStatic }: BarValueProps) {
  const shown = useTransform(grow, (g) => `${Math.round(g * value)}%`);

  return (
    <motion.span className={styles.value}>
      {isStatic ? `${value}%` : shown}
    </motion.span>
  );
}

export function ColorTechnique() {
  const articleRef = useRef<HTMLElement>(null);
  const { progress, isStatic } = usePinnedScroll(articleRef);

  // 0 — empty chart, 1 — bars at full height
  const grow = useTransform(progress, [0.1, 0.5], [0, 1]);
  const text = useReveal(progress, [0.55, 0.75]);

  return (
    <article
      ref={articleRef}
      className={styles.color}
      data-static={isStatic || undefined}
    >
      <div className={styles.stage}>
        <div className={styles.layout}>
          <motion.div
            className={styles.slide}
            style={isStatic ? undefined : ({ "--grow": grow } as MotionStyle)}
          >
            <p className={styles.chartTitle}>
              Сколько информации человек помнит через 3&nbsp;дня
            </p>
            <div
              className={styles.plot}
              role="img"
              aria-label="Только услышал: 10 процентов. Услышал и увидел картинку: 65 процентов."
            >
              {TICKS.map((tick) => (
                <Fragment key={tick}>
                  <div
                    className={styles.gridLine}
                    style={{ bottom: toPercent(tick) }}
                    data-base={tick === 0 || undefined}
                  />
                  <span
                    className={styles.tick}
                    style={{ bottom: toPercent(tick) }}
                  >
                    {tick}%
                  </span>
                </Fragment>
              ))}
              <div className={styles.bars}>
                {BARS.map(({ label, value, tone }) => (
                  <div key={label} className={styles.column}>
                    <BarValue value={value} grow={grow} isStatic={isStatic} />
                    <div
                      className={styles.bar}
                      data-tone={tone}
                      style={{ "--height": toPercent(value) } as CSSProperties}
                    />
                  </div>
                ))}
              </div>
            </div>
            <div className={styles.legend}>
              {BARS.map(({ label }) => (
                <span key={label}>{label}</span>
              ))}
            </div>
          </motion.div>
          <motion.div
            className={styles.text}
            style={isStatic ? undefined : text}
          >
            <h3 className={styles.title}>Цвет несёт смысл</h3>
            <p className={styles.description}>
              Цвет работает, когда за&nbsp;ним стоит значение. На&nbsp;графике
              красный&nbsp;— мало, синий&nbsp;— много, и&nbsp;легенда
              не&nbsp;нужна. Если цвет ничего не&nbsp;означает, он только
              отвлекает.
            </p>
            <p className={styles.description}>
              На&nbsp;этой странице так&nbsp;же: синий&nbsp;— приёмы,
              красный&nbsp;— ошибки.
            </p>
          </motion.div>
        </div>
      </div>
    </article>
  );
}
