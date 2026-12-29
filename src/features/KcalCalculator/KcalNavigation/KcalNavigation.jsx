import { NavLink } from "react-router-dom";
import t from "../../../i18n/kcal";
import styles from "./KcalNavigation.module.css";

function KcalNavigation() {
  return (
    <nav aria-label={t.nav.label} className={`noSelect ${styles.kcalNav}`}>
      <ul>
        <li>
          <NavLink to="/kcalcalculator/stats">{t.nav.stats}</NavLink>
        </li>
        <li>
          <NavLink to="/kcalcalculator/calculator">{t.nav.calculator}</NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default KcalNavigation;
