import styles from "./LegalPage.module.css";
import ButtonBack from "../ButtonBack/ButtonBack";
import RichText from "../RichText/RichText";

// Page made of titled sections: privacy and terms of use
function LegalPage({ text: t }) {
  return (
    <div className={styles.wrapper}>
      <ButtonBack />

      <h1 className={styles.mainTitle}>{t.title}</h1>

      {t.sections.map((section, index) => (
        <div
          key={section.title}
          className={`${styles.block} ${
            index < t.sections.length - 1 ? styles.blockUnderlined : ""
          }`}
        >
          <h2 className={styles.secondaryTitle}>{section.title}</h2>
          {section.blocks.map((block, i) =>
            block.list ? (
              <ul key={i}>
                {block.list.map((item) => (
                  <li key={item}>
                    <RichText>{item}</RichText>
                  </li>
                ))}
              </ul>
            ) : (
              <p key={i} className={styles.content}>
                <RichText>{block}</RichText>
              </p>
            )
          )}
        </div>
      ))}

      <ButtonBack />
    </div>
  );
}

export default LegalPage;
