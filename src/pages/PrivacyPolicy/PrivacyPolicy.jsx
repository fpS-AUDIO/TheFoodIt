import styles from "./PrivacyPolicy.module.css";
import ButtonBack from "../../components/ButtonBack/ButtonBack";
import RichText from "../../components/RichText/RichText";
import t from "../../i18n/privacy";

function PrivacyPolicy() {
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

export default PrivacyPolicy;
