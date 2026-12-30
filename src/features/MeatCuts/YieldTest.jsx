import styles from "./YieldTest.module.css";
import { useState } from "react";
import Button from "../../components/Button/Button";
import NumberInput from "../../components/NumberInput/NumberInput";
import Field from "../../components/Field/Field";
import { formatNumber } from "../../i18n";
import t from "../../i18n/meatCuts";
import { calculateYield } from "./meatYield";

const text = t.yield;
const fields = [
  { name: "bought", suffix: "kg" },
  { name: "clean", suffix: "kg" },
  { name: "cooked", suffix: "kg" },
  { name: "price", suffix: "€/kg" },
];

// onUse receives what the food cost needs: { waste, price } as texts
function YieldTest({ onUse }) {
  const [values, setValues] = useState({ bought: "", clean: "", cooked: "", price: "" });
  const result = calculateYield(values);

  const lines = [
    [text.waste, result.waste, (value) => `${formatNumber(value, 1)}%`],
    [text.cookingLoss, result.cookingLoss, (value) => `${formatNumber(value, 1)}%`],
    [text.cleanPrice, result.cleanPrice, (value) => `${formatNumber(value)} €/kg`],
    [text.cookedPrice, result.cookedPrice, (value) => `${formatNumber(value)} €/kg`],
  ].filter(([, value]) => value !== null);

  function handleSubmit(e) {
    e.preventDefault();
    onUse({
      waste: result.waste === null ? "" : String(Number(result.waste.toFixed(1))),
      price: values.price,
    });
  }

  return (
    <form className={styles.test} onSubmit={handleSubmit}>
      <h3>{text.title}</h3>
      <p className={styles.hint}>{text.hint}</p>
      <div className={styles.fields}>
        {fields.map(({ name, suffix }) => (
          <Field
            key={name}
            id={`yield-${name}`}
            label={text[name]}
            suffix={suffix}
            render={(props) => (
              <NumberInput
                {...props}
                name={name}
                maxLength={8}
                value={values[name]}
                onChange={(e) => setValues({ ...values, [name]: e.target.value })}
              />
            )}
          />
        ))}
      </div>

      <div role="status">
        {result.isWrong && <p className={styles.warning}>{text.wrong}</p>}
        {lines.length > 0 && (
          <dl className={styles.lines}>
            {lines.map(([label, value, format]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{format(value)}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>

      <Button type="submitLarge" htmlType="submit">
        {text.use}
      </Button>
      <p className={styles.hint}>{text.useHint}</p>
    </form>
  );
}

export default YieldTest;
