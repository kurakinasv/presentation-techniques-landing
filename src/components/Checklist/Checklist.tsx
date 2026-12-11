import { ANCHORS } from "@/lib/anchors";
import { CheckGroup } from "./CheckGroup";
import styles from "./Checklist.module.scss";

export function Checklist() {
  return (
    <section id={ANCHORS.checklist} className={styles.checklist}>
      <div className={styles.inner}>
        <div className={styles.intro}>
          <h2 className={styles.title}>Проверьте перед показом</h2>
          <p className={styles.lead}>
            Десять пунктов&nbsp;— по&nbsp;одному на&nbsp;каждый разбор. Отметьте
            все, прежде чем выходить к&nbsp;экрану.
          </p>
        </div>
        <div className={styles.groups}>
          <CheckGroup
            tone="blue"
            title="Приёмы"
            items={[
              "Главное\u00A0— крупно и\u00A0в\u00A0центре",
              "Есть иерархия размера и\u00A0цвета",
              "Главный блок выделен инверсией",
              "Цвет несёт смысл",
              "Взгляд персонажа ведёт к\u00A0тексту",
            ]}
          />
          <CheckGroup
            tone="red"
            title="Ошибки"
            items={[
              "Нет перегруза текстом",
              "Текст не\u00A0меньше 18\u00A0px",
              "Фон не\u00A0спорит с\u00A0текстом",
              "Единый стиль оформления",
              "Есть история от\u00A0А\u00A0к\u00A0Б",
            ]}
          />
        </div>
      </div>
    </section>
  );
}
