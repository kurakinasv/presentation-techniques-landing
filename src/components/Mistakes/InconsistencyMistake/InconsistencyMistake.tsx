"use client";

import { useRef, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import { motion, useMotionValueEvent } from "motion/react";
import { usePinnedScroll, useReveal } from "@/lib/usePinnedScroll";
import rocketRed from "@/assets/images/icons/rocket-red.png";
import starYellow from "@/assets/images/icons/star-yellow.png";
import handPink from "@/assets/images/icons/hand-pink.png";
import rocketBlue from "@/assets/images/icons/rocket-blue.png";
import starBlue from "@/assets/images/icons/star-blue.png";
import calendarBlue from "@/assets/images/icons/calendar-blue.png";
import styles from "./InconsistencyMistake.module.scss";

type Face = { title: string; icon: StaticImageData };

// Each card turns from its mismatched version into the consistent one
const CARDS: { variant: string; before: Face; after: Face }[] = [
  {
    variant: "goals",
    before: { title: "Наши цели", icon: rocketRed },
    after: { title: "Наши цели", icon: rocketBlue },
  },
  {
    variant: "results",
    before: { title: "РЕЗУЛЬТАТЫ", icon: starYellow },
    after: { title: "Результаты", icon: starBlue },
  },
  {
    variant: "plans",
    before: { title: "Планы!!!", icon: handPink },
    after: { title: "Планы", icon: calendarBlue },
  },
];

// Scroll past each point flips the next card, scrolling back flips it back
const FLIPS_AT = [0.3, 0.5, 0.7];
const HALF_FLIP = 0.22;

type CardProps = {
  card: (typeof CARDS)[number];
  flipped: boolean;
  isStatic: boolean;
};

// Turns edge-on to hide the old face, then the new face turns in from the other edge
function FlipCard({ card, flipped, isStatic }: CardProps) {
  const hide = { duration: HALF_FLIP, ease: "easeIn" } as const;
  // Starts turning once the hidden face is edge-on
  const show = {
    duration: HALF_FLIP,
    ease: "easeOut",
    delay: HALF_FLIP,
  } as const;
  // Edge-on under perspective a face still shows as a thin line, so it hides once turned away
  const turnAway = (angle: number) => ({
    rotateY: angle,
    transitionEnd: { visibility: "hidden" as const },
  });
  const turnIn = { rotateY: 0, visibility: "visible" as const };

  return (
    <div className={styles.card}>
      <motion.div
        className={`${styles.face} ${styles.before}`}
        data-variant={card.variant}
        initial={false}
        animate={isStatic ? undefined : flipped ? turnAway(90) : turnIn}
        transition={flipped ? hide : show}
      >
        <span className={styles.faceTitle}>{card.before.title}</span>
        <Image
          className={styles.icon}
          src={card.before.icon}
          alt=""
          sizes="80px"
        />
      </motion.div>
      <motion.div
        className={`${styles.face} ${styles.after}`}
        initial={false}
        animate={isStatic ? undefined : flipped ? turnIn : turnAway(-90)}
        transition={flipped ? show : hide}
      >
        <span className={styles.faceTitle}>{card.after.title}</span>
        <Image
          className={styles.icon}
          src={card.after.icon}
          alt=""
          sizes="80px"
        />
      </motion.div>
    </div>
  );
}

export function InconsistencyMistake() {
  const articleRef = useRef<HTMLElement>(null);
  const { progress, isStatic } = usePinnedScroll(articleRef);

  const header = useReveal(progress, [0.05, 0.25]);
  const [flippedCount, setFlippedCount] = useState(0);
  useMotionValueEvent(progress, "change", (value) =>
    setFlippedCount(FLIPS_AT.filter((at) => value > at).length),
  );
  // The label switches once the last card has turned
  const allFlipped = flippedCount === CARDS.length;
  const labelTransition = {
    duration: 0.2,
    delay: allFlipped ? 2 * HALF_FLIP : 0,
  };

  return (
    <article
      ref={articleRef}
      className={styles.inconsistency}
      data-static={isStatic || undefined}
    >
      <div className={styles.stage}>
        <div className={styles.layout}>
          <motion.div
            className={styles.header}
            style={isStatic ? undefined : header}
          >
            <h3 className={styles.title}>Разнобой в&nbsp;оформлении</h3>
            <p className={styles.description}>
              Разные шрифты, цвета и&nbsp;регистр выглядят как слайды
              из&nbsp;трёх разных презентаций. Один шрифт, одна палитра
              и&nbsp;иконки в&nbsp;одном стиле собирают их в&nbsp;целое.
            </p>
          </motion.div>
          <div className={styles.example}>
            <div className={styles.labels}>
              <motion.span
                className={`${styles.label} ${styles.beforeLabel}`}
                data-kind="before"
                initial={false}
                animate={isStatic ? undefined : { opacity: allFlipped ? 0 : 1 }}
                transition={labelTransition}
              >
                Было
              </motion.span>
              <motion.span
                className={styles.label}
                data-kind="after"
                initial={false}
                animate={isStatic ? undefined : { opacity: allFlipped ? 1 : 0 }}
                transition={labelTransition}
              >
                Стало
              </motion.span>
            </div>
            <div className={styles.slide}>
              {CARDS.map((card, index) => (
                <FlipCard
                  key={card.variant}
                  card={card}
                  flipped={index < flippedCount}
                  isStatic={isStatic}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
