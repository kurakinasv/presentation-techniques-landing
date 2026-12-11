import { ANCHORS } from "@/lib/anchors";
import { SectionIntro } from "@/components/SectionIntro/SectionIntro";
import { TextOverloadMistake } from "./TextOverloadMistake/TextOverloadMistake";
import { SmallTextMistake } from "./SmallTextMistake/SmallTextMistake";
import { BackgroundMistake } from "./BackgroundMistake/BackgroundMistake";
import { InconsistencyMistake } from "./InconsistencyMistake/InconsistencyMistake";
import { FactsMistake } from "./FactsMistake/FactsMistake";
import styles from "./Mistakes.module.scss";

export function Mistakes() {
  return (
    <section id={ANCHORS.mistakes}>
      <div className={styles.inner}>
        <SectionIntro
          tone="red"
          title="Ошибки"
          lead="Пять ошибок, из-за которых слайд не&nbsp;читают. Рядом с&nbsp;каждой&nbsp;— как её исправить."
        />
      </div>
      {/* Full width: each mistake sets its own container, like the techniques */}
      <div className={styles.list}>
        <TextOverloadMistake />
        <SmallTextMistake />
        <BackgroundMistake />
        <InconsistencyMistake />
        <FactsMistake />
      </div>
    </section>
  );
}
