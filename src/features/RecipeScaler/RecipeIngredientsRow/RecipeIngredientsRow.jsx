import styles from "./RecipeIngredientsRow.module.css";

import NumberInput from "../../../components/NumberInput/NumberInput";

function RecipeIngredientsRow({
  index,
  ingredient,
  units,
  handleIngredientChange,
}) {
  return (
    <div key={index} className={styles.ingredientRow}>
      <NumberInput
        placeholder="Quantity"
        aria-label={`Quantity ${index + 1}`}
        name="quantity"
        value={ingredient.quantity}
        onChange={(e) => handleIngredientChange(index, e)}
        required
        className={styles.formInput}
      />
      <select
        aria-label={`Unit ${index + 1}`}
        name="unit"
        value={ingredient.unit}
        onChange={(e) => handleIngredientChange(index, e)}
        required
        className={styles.formSelect}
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
        className={styles.formInput}
      />
    </div>
  );
}

export default RecipeIngredientsRow;
