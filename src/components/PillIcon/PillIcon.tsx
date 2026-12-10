import styles from "./PillIcon.module.scss";

export type Tone = "blue" | "red";

type Props = {
  tone: Tone;
  size: number;
  seam?: boolean;
  highlight?: boolean;
};

export function PillIcon({ tone, size, seam, highlight }: Props) {
  return (
    <svg
      className={styles[tone]}
      width={size}
      height={size}
      viewBox="0 0 200 200"
      aria-hidden="true"
    >
      <g transform="rotate(-45 100 100)">
        <rect className={styles.body} x="58" y="8" width="84" height="184" rx="42" />
        <path className={styles.cap} d="M58 100 V50 A42 42 0 0 1 142 50 V100 Z" />
        {seam && <rect className={styles.seam} x="58" y="97" width="84" height="6" />}
        {highlight && <path className={styles.highlight} d="M75 84 V52 A25 25 0 0 1 90 29" />}
      </g>
    </svg>
  );
}
