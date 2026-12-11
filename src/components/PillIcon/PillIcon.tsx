import Image from "next/image";
import medicalBlue from "@/assets/medical-blue.png";
import medicalRed from "@/assets/medical-red.png";
import styles from "./PillIcon.module.scss";

export type Tone = "blue" | "red";

const SOURCES = { blue: medicalBlue, red: medicalRed };

type Props = {
  tone: Tone;
  size: number;
};

export function PillIcon({ tone, size }: Props) {
  return (
    <Image
      className={styles.pill}
      src={SOURCES[tone]}
      width={size}
      height={size}
      alt=""
    />
  );
}
