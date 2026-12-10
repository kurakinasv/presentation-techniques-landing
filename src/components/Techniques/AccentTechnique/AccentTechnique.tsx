"use client";

import { useLayoutEffect, useRef } from "react";
import { motion, useMotionValue, useTransform } from "motion/react";
import { usePinnedScroll, useReveal } from "@/lib/usePinnedScroll";
import styles from "./AccentTechnique.module.scss";

// Scroll progress: the slide shrinks from full screen to its place, then the text shows up
const SHRINK_END = 0.55;
const TEXT_START = 0.6;
const TEXT_END = 0.8;

export function AccentTechnique() {
  const articleRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const slideRef = useRef<HTMLDivElement>(null);
  const { progress, isStatic } = usePinnedScroll(articleRef);

  // Offset and scale that make the slide cover the whole stage
  const coverX = useMotionValue(0);
  const coverY = useMotionValue(0);
  const coverScale = useMotionValue(1);

  // 1 — the slide covers the screen, 0 — it is in its place
  const cover = useTransform(progress, [0, SHRINK_END], [1, 0]);
  const x = useTransform(() => coverX.get() * cover.get());
  const y = useTransform(() => coverY.get() * cover.get());
  const scale = useTransform(() => 1 + (coverScale.get() - 1) * cover.get());
  const borderRadius = useTransform(cover, [1, 0], [0, 4]);
  const text = useReveal(progress, [TEXT_START, TEXT_END]);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    const slide = slideRef.current;
    if (!stage || !slide) return;

    const measure = () => {
      // offset* ignore transforms, so this is the slide's final place within the stage
      const { offsetLeft, offsetTop, offsetWidth, offsetHeight } = slide;
      coverX.set(stage.clientWidth / 2 - (offsetLeft + offsetWidth / 2));
      coverY.set(stage.clientHeight / 2 - (offsetTop + offsetHeight / 2));
      coverScale.set(
        Math.max(
          stage.clientWidth / offsetWidth,
          stage.clientHeight / offsetHeight,
        ),
      );
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    observer.observe(slide);
    return () => observer.disconnect();
  }, [coverX, coverY, coverScale]);

  return (
    <article
      ref={articleRef}
      className={styles.accent}
      data-static={isStatic || undefined}
    >
      <div ref={stageRef} className={styles.stage}>
        <div className={styles.layout}>
          <motion.div
            className={styles.text}
            style={isStatic ? undefined : text}
          >
            <h3 className={styles.title}>Акцент размером и&nbsp;положением</h3>
            <p className={styles.description}>
              Главное на&nbsp;слайде&nbsp;— самое крупное и&nbsp;стоит
              в&nbsp;центре. Зритель находит его за&nbsp;секунду, а&nbsp;подписи
              читает потом, если нужно
            </p>
          </motion.div>
          <motion.div
            ref={slideRef}
            className={styles.slide}
            style={isStatic ? undefined : { x, y, scale, borderRadius }}
          >
            <div className={styles.meta}>
              <span>Итоги квартала</span>
              <span>Q3&nbsp;2026</span>
            </div>
            <div className={styles.focus}>
              <p className={styles.figure}>+38%</p>
              <p className={styles.caption}>рост выручки</p>
            </div>
          </motion.div>
        </div>
      </div>
    </article>
  );
}
