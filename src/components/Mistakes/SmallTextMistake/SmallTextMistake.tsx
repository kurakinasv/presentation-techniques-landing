"use client";

import { useLayoutEffect, useRef } from "react";
import { motion, useMotionValue, useTransform } from "motion/react";
import { usePinnedScroll, useReveal } from "@/lib/usePinnedScroll";
import styles from "./SmallTextMistake.module.scss";

const MIN_SIZE = 18;
const ROWS = [
  { size: 54, letters: "ШБ" },
  { size: 44, letters: "МНК" },
  { size: 32, letters: "ЫМБШ" },
  { size: 24, letters: "БЫНКМ" },
  { size: 18, letters: "ИНШМК" },
  { size: 14, letters: "НШЫИКБ" },
  { size: 10, letters: "ШИНБКЫ" },
  { size: 8, letters: "КНШМЫБИ" },
];
const MIN_ROW = ROWS.findIndex(({ size }) => size === MIN_SIZE);
// Space between the band's lines and the row inside it
const BAND_PADDING = 6;

const sizeStatus = (size: number) =>
  size === MIN_SIZE ? "min" : size < MIN_SIZE ? "small" : undefined;

export function SmallTextMistake() {
  const articleRef = useRef<HTMLElement>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const { progress, isStatic } = usePinnedScroll(articleRef);

  // Where the band starts (around the smallest row) and where it stops (around the minimum)
  const fromTop = useMotionValue(0);
  const fromHeight = useMotionValue(0);
  const toTop = useMotionValue(0);
  const toHeight = useMotionValue(0);

  const move = useTransform(progress, [0.1, 0.5], [0, 1]);
  const bandY = useTransform(
    () => fromTop.get() + (toTop.get() - fromTop.get()) * move.get(),
  );
  const bandHeight = useTransform(
    () => fromHeight.get() + (toHeight.get() - fromHeight.get()) * move.get(),
  );
  const text = useReveal(progress, [0.55, 0.75]);

  useLayoutEffect(() => {
    const smallest = rowRefs.current[ROWS.length - 1];
    const minimum = rowRefs.current[MIN_ROW];
    if (!smallest || !minimum) return;

    const measure = () => {
      fromTop.set(smallest.offsetTop - BAND_PADDING);
      fromHeight.set(smallest.offsetHeight + BAND_PADDING * 2);
      toTop.set(minimum.offsetTop - BAND_PADDING);
      toHeight.set(minimum.offsetHeight + BAND_PADDING * 2);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(smallest);
    observer.observe(minimum);
    return () => observer.disconnect();
  }, [fromTop, fromHeight, toTop, toHeight]);

  return (
    <article
      ref={articleRef}
      className={styles.smallText}
      data-static={isStatic || undefined}
    >
      <div className={styles.stage}>
        <div className={styles.layout}>
          <div className={styles.chart}>
            {ROWS.map(({ size, letters }, index) => (
              <div
                key={size}
                ref={(row) => {
                  rowRefs.current[index] = row;
                }}
                className={styles.row}
              >
                <span className={styles.size} data-status={sizeStatus(size)}>
                  {size}&nbsp;px
                </span>
                <span className={styles.letters} style={{ fontSize: size }}>
                  {letters}
                </span>
              </div>
            ))}
            <motion.div
              className={styles.band}
              style={
                isStatic
                  ? { y: toTop, height: toHeight }
                  : { y: bandY, height: bandHeight }
              }
            >
              <span className={styles.bandLabel}>
                минимум для основного текста
              </span>
            </motion.div>
          </div>
          <motion.div
            className={styles.text}
            style={isStatic ? undefined : text}
          >
            <h3 className={styles.title}>Мелкий текст</h3>
            <p className={styles.description}>
              С&nbsp;дальних рядов мелкий текст превращается в&nbsp;серые
              полосы. Проверьте себя по&nbsp;таблице: основной текст
              на&nbsp;слайде&nbsp;— не&nbsp;меньше 18&nbsp;px.
            </p>
          </motion.div>
        </div>
      </div>
    </article>
  );
}
