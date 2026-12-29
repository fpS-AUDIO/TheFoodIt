import styles from "./FoodCostIngredientRow.module.css";

import NumberInput from "../../../components/NumberInput/NumberInput";
import t from "../../../i18n/foodCost";
import { unitName } from "../../../i18n/units";
import { unitPriceConversion } from "../../../pages/FoodCost/FoodCostHelper";

function FoodCostIngredientRow({
  index,
  ingredient,
  units,
  handleIngredientChange,
}) {
  // Destructure unit from the ingredient prop for clarity
  const { unit } = ingredient;

  return (
    <div key={index} className={styles.ingredientRow}>
      <NumberInput
        placeholder={t.form.quantity}
        aria-label={`${t.form.quantity} ${index + 1}`}
        name="quantity"
        value={ingredient.quantity}
        onChange={(e) => handleIngredientChange(index, e)}
        required
        className={`${styles.formInput} ${styles.firstChild}`}
      />
      <select
        aria-label={`${t.form.unit} ${index + 1}`}
        name="unit"
        value={ingredient.unit}
        onChange={(e) => handleIngredientChange(index, e)}
        required
        className={`${styles.formSelect} ${styles.secondChild}`}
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
        className={`${styles.formInput} ${styles.thirdChild}`}
      />

      <NumberInput
        placeholder={t.form.price}
        aria-label={`${t.form.price} ${index + 1}`}
        name="price"
        value={ingredient.price}
        onChange={(e) => handleIngredientChange(index, e)}
        required
        className={`${styles.formInput} ${styles.forthChild}`}
      />

      <p className={`${styles.priceUnit} ${styles.fifthChild}`}>
        € / {unitName(unitPriceConversion[unit])}
      </p>
    </div>
  );
}

export default FoodCostIngredientRow;
