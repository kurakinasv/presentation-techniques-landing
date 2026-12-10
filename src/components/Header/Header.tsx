"use client";

import { useEffect, useState } from "react";
import { ANCHORS, href } from "@/lib/anchors";
import { HEADER_HEIGHT } from "@/lib/layout";
import { PillIcon, type Tone } from "@/components/PillIcon/PillIcon";
import styles from "./Header.module.scss";

const NAV: { id: string; label: string; tone?: Tone }[] = [
  { id: ANCHORS.techniques, label: "Приёмы", tone: "blue" },
  { id: ANCHORS.mistakes, label: "Ошибки", tone: "red" },
  { id: ANCHORS.checklist, label: "Чек-лист" },
];

export function Header() {
  const [navVisible, setNavVisible] = useState(false);

  useEffect(() => {
    const pills = document.getElementById(ANCHORS.choicePills);
    if (!pills) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        setNavVisible(!entry.isIntersecting && entry.boundingClientRect.top < 0);
      },
      // The pills count as gone once they slide under the header
      { rootMargin: `-${HEADER_HEIGHT}px 0px 0px 0px` },
    );
    observer.observe(pills);
    return () => observer.disconnect();
  }, []);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <nav className={styles.nav} aria-label="Разделы" data-visible={navVisible}>
          {NAV.map(({ id, label, tone }) => (
            <a key={id} className={styles.link} href={href(id)}>
              {tone && <PillIcon tone={tone} size={18} />}
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
