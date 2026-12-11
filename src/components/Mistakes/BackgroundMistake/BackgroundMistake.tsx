"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useTransform } from "motion/react";
import { usePinnedScroll, useReveal } from "@/lib/usePinnedScroll";
import { useCoverSlide } from "@/lib/useCoverSlide";
import festival from "@/assets/images/festival.jpg";
import styles from "./BackgroundMistake.module.scss";

export function BackgroundMistake() {
  const articleRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const slideRef = useRef<HTMLDivElement>(null);
  const { progress, isStatic } = usePinnedScroll(articleRef);

  // Full-screen slide: first the photo darkens under the headline, then the slide shrinks, then the text shows up
  const plateOpacity = useTransform(progress, [0.05, 0.25], [0, 1]);
  const cover = useTransform(progress, [0.3, 0.65], [1, 0]);
  const slide = useCoverSlide(stageRef, slideRef, cover);
  const text = useReveal(progress, [0.7, 0.85]);

  return (
    <article
      ref={articleRef}
      className={styles.background}
      data-static={isStatic || undefined}
    >
      <div ref={stageRef} className={styles.stage}>
        <div className={styles.layout}>
          <motion.div
            ref={slideRef}
            className={styles.slide}
            style={isStatic ? undefined : slide}
          >
            <Image
              className={styles.photo}
              src={festival}
              alt="Толпа на фестивале в цветном дыму"
              fill
              // The slide starts full screen
              sizes="100vw"
            />
            <motion.div
              className={styles.plate}
              style={isStatic ? undefined : { opacity: plateOpacity }}
            />
            <div className={styles.headline}>
              <span className={styles.event}>Летний фестиваль</span>
              <span className={styles.date}>12–14 июля</span>
            </div>
          </motion.div>
          <motion.div
            className={styles.text}
            style={isStatic ? undefined : text}
          >
            <h3 className={styles.title}>Фон спорит с&nbsp;текстом</h3>
            <p className={styles.description}>
              Пёстрое фото съедает заголовок. Перенесите текст на&nbsp;спокойную
              плашку или выберите снимок с&nbsp;пустым местом под надпись.
            </p>
          </motion.div>
        </div>
      </div>
    </article>
  );
}
