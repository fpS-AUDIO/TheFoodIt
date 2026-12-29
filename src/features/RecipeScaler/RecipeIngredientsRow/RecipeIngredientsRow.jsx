import styles from "./RecipeIngredientsRow.module.css";

import NumberInput from "../../../components/NumberInput/NumberInput";
import t from "../../../i18n/recipeScaler";
import { unitName } from "../../../i18n/units";

function RecipeIngredientsRow({
  index,
  ingredient,
  units,
  handleIngredientChange,
}) {
  return (
    <div key={index} className={styles.ingredientRow}>
      <NumberInput
        placeholder={t.form.quantity}
        aria-label={`${t.form.quantity} ${index + 1}`}
        name="quantity"
        value={ingredient.quantity}
        onChange={(e) => handleIngredientChange(index, e)}
        required
        className={styles.formInput}
      />
      <select
        aria-label={`${t.form.unit} ${index + 1}`}
        name="unit"
        value={ingredient.unit}
        onChange={(e) => handleIngredientChange(index, e)}
        required
        className={styles.formSelect}
      >
        {units.map((unit, i) => (
          <option key={i} value={unit}>
            {unitName(unit)}
          </option>
        ))}
      </select>
      <input
        type="text"
        placeholder={t.form.ingredient}
        aria-label={`${t.form.ingredient} ${index + 1}`}
        name="name"
        value={ingredient.name}
        onChange={(e) => handleIngredientChange(index, e)}
        required
        className={styles.formInput}
      />
    </div>
  );
}

export default RecipeIngredientsRow;
