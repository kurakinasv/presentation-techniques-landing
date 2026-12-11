"use client";

import { useRef, useState } from "react";
import confetti from "canvas-confetti";
import { PillIcon, type Tone } from "@/components/PillIcon/PillIcon";
import styles from "./Checklist.module.scss";

type Props = {
  tone: Tone;
  title: string;
  items: string[];
};

function celebrate(group: HTMLElement, tone: Tone) {
  const rect = group.getBoundingClientRect();
  const root = getComputedStyle(document.documentElement);
  const colors = [
    `--color-${tone}-400`,
    `--color-${tone}-500`,
    `--color-${tone}-600`,
    "--color-paper",
  ].map((name) => root.getPropertyValue(name).trim());

  confetti({
    particleCount: 120,
    spread: 80,
    startVelocity: 40,
    origin: {
      x: (rect.left + rect.width / 2) / window.innerWidth,
      y: (rect.top + rect.height / 2) / window.innerHeight,
    },
    colors,
    disableForReducedMotion: true,
  });
}

export function CheckGroup({ tone, title, items }: Props) {
  const groupRef = useRef<HTMLDivElement>(null);
  const [checked, setChecked] = useState(() => items.map(() => false));
  // Confetti only the first time the whole list gets checked
  const celebrated = useRef(false);

  function toggle(index: number) {
    const next = checked.map((value, i) => (i === index ? !value : value));
    setChecked(next);
    if (!celebrated.current && next.every(Boolean) && groupRef.current) {
      celebrated.current = true;
      celebrate(groupRef.current, tone);
    }
  }

  return (
    <div ref={groupRef} className={styles.group} data-tone={tone}>
      <div className={styles.groupHeader}>
        <PillIcon tone={tone} size={36} />
        <h3 className={styles.groupTitle}>{title}</h3>
      </div>
      {items.map((item, index) => (
        <label key={item} className={styles.item}>
          <input
            className={styles.input}
            type="checkbox"
            checked={checked[index]}
            onChange={() => toggle(index)}
          />
          <svg className={styles.box} viewBox="0 0 24 24" aria-hidden="true">
            <rect x="1" y="1" width="22" height="22" rx="4" />
            <path d="M6 12.5l4 4 8-9" pathLength={1} />
          </svg>
          {item}
        </label>
      ))}
    </div>
  );
}
