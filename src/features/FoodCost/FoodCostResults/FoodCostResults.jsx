import styles from "./FoodCostResults.module.css";

// redux
import { useSelector, useDispatch } from "react-redux";
import { updateFoodCostData } from "../../../store/slices/foodCostSlice";

// general components
import Button from "../../../components/Button/Button";

// texts
import t from "../../../i18n/foodCost";
import { formatNumber } from "../../../i18n";

// feature components
import FoodCostResultsRow from "../FoodCostResultsRow/FoodCostResultsRow";

function FoodCostResults() {
  // global state
  const dispatch = useDispatch();
  const foodCost = useSelector((store) => store.foodCost);

  function handleRecalculate() {
    dispatch(updateFoodCostData(null));
  }

  // path to logo file
  const logoPath = `${import.meta.env.VITE_PUBLIC_URL}TheFoodIt-logo.png`;
  async function handleGeneratePDF() {
    // the PDF library is heavy: it is downloaded only when needed
    const { generatePDF } = await import("./FoodCostResultsPdfHelper");
    generatePDF(foodCost.userFoodCostData, logoPath);
  }

  if (!foodCost.userFoodCostData)
    return null;

  return (
    <>
      <div className={styles.statsContainer}>
        <h2 className={styles.subTitle}>{t.results.dish}</h2>
        <div className={styles.subContainer}>
          <div className={styles.statsRow}>
            <p className={styles.label}>{t.results.name}: </p>
            <p>{foodCost.userFoodCostData.dishName}</p>
          </div>

          <div className={styles.statsRow}>
            <p className={styles.label}>{t.results.sellingPrice}: </p>
            <p>{formatNumber(foodCost.userFoodCostData.sellingPrice)} €</p>
          </div>
        </div>

        <h2 className={styles.subTitle}>{t.results.ingredients}</h2>
        <div className={styles.subContainer}>
          {foodCost.userFoodCostData.ingredients.map((ingredient, index) => {
            return <FoodCostResultsRow ingredient={ingredient} key={index} />;
          })}
        </div>

        <h2 className={styles.subTitle}>{t.results.results}</h2>
        <div className={styles.subContainer}>
          <div className={styles.statsRow}>
            <p className={styles.label}>{t.results.total}: </p>
            <p>{formatNumber(foodCost.userFoodCostData.totalIngredientsCost)} €</p>
          </div>
          <div className={styles.statsRow}>
            <p className={styles.label}>{t.results.foodCost}: </p>
            <p>{formatNumber(foodCost.userFoodCostData.foodCostPercentage)} %</p>
          </div>
        </div>
      </div>

      <div className={styles.btnsBox}>
        <Button onClick={handleGeneratePDF} type="cta">
          {t.results.pdf}
        </Button>

        <Button onClick={handleRecalculate} type="submitLarge">
          {t.results.again}
        </Button>
      </div>
    </>
  );
}

export default FoodCostResults;
