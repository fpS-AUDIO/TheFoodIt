import styles from "./RecipeScalerResults.module.css";


import { useDispatch, useSelector } from "react-redux";
import {
  setIsUserSubmittedRecipeScaler,
  updateRecipeScalerIngredients,
  updateRecipeScalerTotPortions,
} from "../../../store/slices/recipeScalerSlice";

// general components
import Button from "../../../components/Button/Button";
import Disclairmer from "../../../components/Disclairmer/Disclairmer";

// texts
import t from "../../../i18n/recipeScaler";
import { formatNumber } from "../../../i18n";
import { unitName } from "../../../i18n/units";

function RecipeScalerResults() {
  const dispatch = useDispatch();
  const recipeScaler = useSelector((store) => store.recipeScaler);

  function handleRecalculate() {
    dispatch(updateRecipeScalerTotPortions(0));
    dispatch(updateRecipeScalerIngredients([]));
    dispatch(setIsUserSubmittedRecipeScaler(false));
  }

  // path to logo file
  const logoPath = `${import.meta.env.VITE_PUBLIC_URL}TheFoodIt-logo.png`;
  async function handleGeneratePDF() {
    // the PDF library is heavy: it is downloaded only when needed
    const { generatePDF } = await import("./RecipeScalerResultsPdfHelper");
    generatePDF(
      recipeScaler.updatedRecipeScalerIngredients,
      recipeScaler.recipeScalerTotPortions,
      logoPath
    );
  }

  return (
    <div className={styles.resultsContainer}>
      <h2 className={styles.title}>
        {t.results.title(
          formatNumber(recipeScaler.recipeScalerTotPortions, 0, 2)
        )}
      </h2>
      {recipeScaler.updatedRecipeScalerIngredients.map((ingredient, index) => (
        <div key={index} className={styles.resultsRow}>
          <p className={styles.pLabel}>{ingredient.name}</p>
          <p className={styles.pQuantity}>{formatNumber(Number(ingredient.quantity))}</p>
          <p className={styles.pUnit}>&nbsp;{unitName(ingredient.unit)}</p>
        </div>
      ))}
      <div className={styles.btnBox}>
        <Button onClick={handleGeneratePDF} type="cta">
          {t.results.pdf}
        </Button>
        <Button onClick={handleRecalculate} type="submitLarge">
          {t.results.again}
        </Button>
      </div>

      <Disclairmer message={t.disclaimer} />
    </div>
  );
}

export default RecipeScalerResults;
