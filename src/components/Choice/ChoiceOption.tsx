"use client";

import type { MouseEvent } from "react";
import { href } from "@/lib/anchors";
import { PillIcon, type Tone } from "@/components/PillIcon/PillIcon";
import styles from "./Choice.module.scss";

type Props = {
  tone: Tone;
  target: string;
  title: string;
  description: string;
};

// A circle grows out of the pill over the whole screen, the page jumps to the section under it,
// then the middle of the circle opens up and only its outline leaves the screen
async function enterPortal(pill: Element, section: HTMLElement, tone: Tone, target: string) {
  const { left, top, width, height } = pill.getBoundingClientRect();
  const x = left + width / 2;
  const y = top + height / 2;
  const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

  const portal = document.createElement("div");
  portal.className = styles.portal;
  portal.dataset.tone = tone;
  portal.style.setProperty("--portal-x", `${x}px`);
  portal.style.setProperty("--portal-y", `${y}px`);
  document.body.append(portal);

  // Accelerates to the end: the hole opens right as the circle covers the screen, without a pause in between
  await portal.animate(
    { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
    { duration: 550, easing: "cubic-bezier(0.5, 0, 0.75, 0)", fill: "forwards" },
  ).finished;

  section.scrollIntoView({ behavior: "instant" });
  history.pushState(null, "", href(target));

  await portal.animate(
    { "--portal-hole": ["0px", `${radius}px`] },
    { duration: 700, easing: "cubic-bezier(0.33, 1, 0.68, 1)", fill: "forwards" },
  ).finished;
  portal.remove();
}

export function ChoiceOption({ tone, target, title, description }: Props) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    const pill = event.currentTarget.querySelector("svg");
    const section = document.getElementById(target);
    // Without the section or with reduced motion the link works as a plain anchor
    if (!pill || !section || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    event.preventDefault();
    enterPortal(pill, section, tone, target);
  };

  return (
    <a className={styles.option} href={href(target)} onClick={handleClick}>
      <PillIcon tone={tone} size={200} seam highlight />
      <span className={styles.optionTitle} data-tone={tone}>
        {title}
      </span>
      <span className={styles.optionDescription}>{description}</span>
    </a>
  );
}
