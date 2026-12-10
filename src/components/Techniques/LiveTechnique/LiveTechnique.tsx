"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { usePinnedScroll, useReveal } from "@/lib/usePinnedScroll";
import portrait from "@/assets/images/live-portrait.jpg";
import styles from "./LiveTechnique.module.scss";

export function LiveTechnique() {
  const articleRef = useRef<HTMLElement>(null);
  const { progress, isStatic } = usePinnedScroll(articleRef);

  // The photo is there from the start: the viewer looks at the face first, then reads
  const title = useReveal(progress, [0.05, 0.2]);
  const question = useReveal(progress, [0.2, 0.4]);
  const description = useReveal(progress, [0.4, 0.55]);

  return (
    <article
      ref={articleRef}
      className={styles.live}
      data-static={isStatic || undefined}
    >
      <div className={styles.stage}>
        <Image
          className={styles.photo}
          src={portrait}
          alt="Девушка в профиль смотрит вправо, на текст"
          sizes="50vw"
          placeholder="blur"
        />
        <div className={styles.text}>
          <motion.h3
            className={styles.title}
            style={isStatic ? undefined : title}
          >
            Живое на&nbsp;слайде
          </motion.h3>
          <motion.p
            className={styles.question}
            style={isStatic ? undefined : question}
          >
            Куда вы посмотрели первым делом?
          </motion.p>
          <motion.p
            className={styles.description}
            style={isStatic ? undefined : description}
          >
            Лицо на&nbsp;слайде мы замечаем раньше всего остального
            и&nbsp;смотрим туда&nbsp;же, куда смотрит человек на&nbsp;фото.
            Разверните персонажа к&nbsp;тексту&nbsp;— и&nbsp;взгляд зрителя
            пойдёт за&nbsp;ним.
          </motion.p>
        </div>
      </div>
    </article>
  );
}
