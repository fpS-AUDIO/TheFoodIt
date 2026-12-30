import styles from "./Footer.module.css";
import { Link } from "react-router-dom";
import Logo from "../Logo/Logo";
import t from "../../i18n";

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <Logo />
          <p className={styles.development}>{t.footer.development}</p>
          <p>{t.footer.disclaimer}</p>
        </div>

        <nav aria-label={t.footer.tools}>
          <h2>{t.footer.tools}</h2>
          <ul>
            <li><Link to="/foodcost">{t.nav.foodCost}</Link></li>
            <li><Link to="/beverage-cost">{t.nav.beverageCost}</Link></li>
            <li><Link to="/preventivi">{t.nav.quotes}</Link></li>
            <li><Link to="/tagli-di-carne">{t.nav.meatCuts}</Link></li>
            <li><Link to="/recipescaler">{t.nav.scaler}</Link></li>
          </ul>
        </nav>

        <nav aria-label={t.footer.site}>
          <h2>{t.footer.site}</h2>
          <ul>
            <li><Link to="/about">{t.nav.about}</Link></li>
            <li><Link to="/privacypolicy">{t.footer.privacy}</Link></li>
            <li><Link to="/terms">{t.footer.terms}</Link></li>
            <li><Link to="/settings">{t.nav.settings}</Link></li>
            <li><a href="/third-party-licenses.txt">{t.footer.licenses}</a></li>
          </ul>
        </nav>
      </div>

      <p className={styles.copyright}>
        &copy; {new Date().getFullYear()} TheFoodIt. {t.footer.by} Alexander
        Ivanov. {t.footer.rights}
      </p>
    </footer>
  );
}

export default Footer;
