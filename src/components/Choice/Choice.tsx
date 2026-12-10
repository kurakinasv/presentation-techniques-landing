import { ANCHORS } from "@/lib/anchors";
import { ChoiceOption } from "./ChoiceOption";
import styles from "./Choice.module.scss";

export function Choice() {
  return (
    <section id={ANCHORS.choice} className={styles.choice} aria-label="Выбор раздела">
      <div className={styles.intro}>
        <p className={styles.title}>Выбор за&nbsp;вами</p>
        <p className={styles.hint}>Нажмите на&nbsp;таблетку</p>
      </div>
      {/* The pills sit on the border between the dark cover and the light page */}
      <div className={styles.band}>
        <div id={ANCHORS.choicePills} className={styles.options}>
          <ChoiceOption
            tone="blue"
            target={ANCHORS.techniques}
            title="Приёмы"
            description="5&nbsp;приёмов для эффективных презентаций"
          />
          <p className={styles.or}>или</p>
          <ChoiceOption
            tone="red"
            target={ANCHORS.mistakes}
            title="Ошибки"
            description="5&nbsp;ошибок, которые не&nbsp;стоит совершать"
          />
        </div>
      </div>
    </section>
  );
}
