import styles from "./SheetDetails.module.css";
import Field from "../../components/Field/Field";
import { allergenCodes } from "../FoodCost/foodCostModel";
import allergenNames from "../../i18n/allergens";

function SheetDetails({ t, allergens, method, onChange }) {
  const text = t.details;
  function toggle(code) {
    const value = allergens.includes(code)
      ? allergens.filter((item) => item !== code)
      : [...allergens, code];
    onChange({ target: { name: "allergens", value } });
  }

  return (
    <details className={styles.details}>
      <summary>
        <h2>{text.title}</h2>
        <span>{text.optional}</span>
      </summary>

      <fieldset className={styles.allergens} aria-describedby="allergens-hint">
        <legend>{text.allergens}</legend>
        <p id="allergens-hint">{text.allergensHint}</p>
        <div className={styles.options}>
          {allergenCodes.map((code) => (
            <label key={code}>
              <input
                type="checkbox"
                checked={allergens.includes(code)}
                onChange={() => toggle(code)}
              />
              {allergenNames[code]}
            </label>
          ))}
        </div>
      </fieldset>

      <Field
        id="method"
        label={text.method}
        render={(props) => (
          <textarea
            {...props}
            name="method"
            maxLength={5000}
            placeholder={text.methodPlaceholder}
            value={method}
            onChange={onChange}
          />
        )}
      />
    </details>
  );
}

export default SheetDetails;
