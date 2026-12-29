import styles from "./FeatureIntro.module.css";

// Title and short introduction at the top of every tool
function FeatureIntro({ title, children }) {
  return (
    <div className={styles.intro}>
      <h1>{title}</h1>
      <p>{children}</p>
    </div>
  );
}

export default FeatureIntro;
