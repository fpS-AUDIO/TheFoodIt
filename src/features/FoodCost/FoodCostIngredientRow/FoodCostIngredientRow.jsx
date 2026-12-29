import styles from "./FoodCostIngredientRow.module.css";

import NumberInput from "../../../components/NumberInput/NumberInput";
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
        placeholder="Quantity"
        aria-label={`Quantity ${index + 1}`}
        name="quantity"
        value={ingredient.quantity}
        onChange={(e) => handleIngredientChange(index, e)}
        required
        className={`${styles.formInput} ${styles.firstChild}`}
      />
      <select
        aria-label={`Unit ${index + 1}`}
        name="unit"
        value={ingredient.unit}
        onChange={(e) => handleIngredientChange(index, e)}
        required
        className={`${styles.formSelect} ${styles.secondChild}`}
      >
        {units.map((unit, i) => (
          <option key={i} value={unit}>
            {unit}
          </option>
        ))}
      </select>

      <input
        type="text"
        placeholder="Ingredient"
        aria-label={`Ingredient ${index + 1}`}
        name="name"
        value={ingredient.name}
        onChange={(e) => handleIngredientChange(index, e)}
        required
        className={`${styles.formInput} ${styles.thirdChild}`}
      />

      <NumberInput
        placeholder="Price"
        aria-label={`Price ${index + 1}`}
        name="price"
        value={ingredient.price}
        onChange={(e) => handleIngredientChange(index, e)}
        required
        className={`${styles.formInput} ${styles.forthChild}`}
      />

      <p className={`${styles.priceUnit} ${styles.fifthChild}`}>
        € / {unitPriceConversion[unit]}
      </p>
    </div>
  );
}

export default FoodCostIngredientRow;
