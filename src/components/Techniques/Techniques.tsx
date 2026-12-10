import { ANCHORS } from "@/lib/anchors";
import { SectionIntro } from "@/components/SectionIntro/SectionIntro";
import { AccentTechnique } from "./AccentTechnique/AccentTechnique";
import { HierarchyTechnique } from "./HierarchyTechnique/HierarchyTechnique";
import { InversionTechnique } from "./InversionTechnique/InversionTechnique";
import { ColorTechnique } from "./ColorTechnique/ColorTechnique";
import { LiveTechnique } from "./LiveTechnique/LiveTechnique";
import styles from "./Techniques.module.scss";

export function Techniques() {
  return (
    <section id={ANCHORS.techniques}>
      <div className={styles.inner}>
        <SectionIntro
          tone="blue"
          title="Приёмы"
          lead="Пять приёмов, которые помогают зрителю понять слайд с&nbsp;первого взгляда. Рядом с&nbsp;каждым&nbsp;— пример слайда."
        />
      </div>
      {/* Full width: each technique sets its own container, some go edge to edge */}
      <div className={styles.list}>
        <AccentTechnique />
        <HierarchyTechnique />
        <InversionTechnique />
        <ColorTechnique />
        <LiveTechnique />
      </div>
    </section>
  );
}
