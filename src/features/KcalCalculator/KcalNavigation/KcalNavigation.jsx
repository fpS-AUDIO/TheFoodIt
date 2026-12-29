import { NavLink } from "react-router-dom";
import styles from "./KcalNavigation.module.css";

function KcalNavigation() {
  return (
    <nav className={`noSelect ${styles.kcalNav}`}>
      <ul>
        <li>
          <NavLink to="/kcalcalculator/stats">stats</NavLink>
        </li>
        <li>
          <NavLink to="/kcalcalculator/calculator">calculator</NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default KcalNavigation;
