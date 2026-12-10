import { PillIcon, type Tone } from "@/components/PillIcon/PillIcon";
import styles from "./SectionIntro.module.scss";

type Props = {
  tone: Tone;
  title: string;
  lead: string;
};

export function SectionIntro({ tone, title, lead }: Props) {
  return (
    <div className={styles.intro}>
      <div className={styles.content}>
        <div className={styles.heading}>
          <PillIcon tone={tone} size={104} seam />
          <h2 className={styles.title}>{title}</h2>
        </div>
        <p className={styles.lead}>{lead}</p>
      </div>
    </div>
  );
}
