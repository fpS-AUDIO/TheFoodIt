import styles from "./PageNotFound.module.css";
import Button from "../../components/Button/Button";
import t from "../../i18n";

function PageNotFound() {
  return (
    <div className={styles.wrapper}>
      <h1>{t.notFound.title}</h1>
      <p>{t.notFound.text}</p>
      <Button type="cta" to="/">
        {t.notFound.button}
      </Button>
    </div>
  );
}

export default PageNotFound;
