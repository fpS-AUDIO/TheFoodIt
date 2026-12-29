import styles from "./FoodCostResultsRow.module.css";
import t from "../../../i18n/foodCost";
import { formatNumber } from "../../../i18n";
import { formatDose, unitName } from "../../../i18n/units";

function FoodCostResultsRow({ ingredient }) {
  return (
    <div className={styles.statsRowLong}>
      <p className={`${styles.label} ${styles.firstChild}`}>
        {ingredient.name}
      </p>
      <p className={`${styles.ingredientStats} ${styles.secondChild}`}>
        {formatDose(ingredient.onePortionValue, ingredient.baseUnit)}{" "}
        {t.results.at} {formatNumber(ingredient.price, 2, 4)} € /{" "}
        {unitName(ingredient.priceUnit)}
      </p>
      <p className={`${styles.ingredientStatsCost} ${styles.thirdChild}`}>
        {formatNumber(ingredient.finalCostPerPortion)} €
      </p>
    </div>
  );
}

export default FoodCostResultsRow;
