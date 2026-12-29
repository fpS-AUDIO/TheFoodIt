import styles from "./About.module.css";
import RichText from "../../components/RichText/RichText";
import t from "../../i18n/about";

function About() {
  return (
    <div className={styles.wrapper}>
      <h1 className={styles.mainTitle}>{t.title}</h1>

      {t.sections.map((section, index) => (
        <div
          key={section.title}
          className={`${styles.block} ${
            index < t.sections.length - 1 ? styles.blockUnderlined : ""
          }`}
        >
          <h2 className={styles.secondaryTitle}>{section.title}</h2>
          {section.text.map((paragraph) => (
            <p key={paragraph} className={styles.content}>
              <RichText>{paragraph}</RichText>
            </p>
          ))}
        </div>
      ))}
    </div>
  );
}

export default About;
