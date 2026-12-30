import styles from "./TargetPanel.module.css";
import NumberInput from "../../components/NumberInput/NumberInput";
import Field from "../../components/Field/Field";
import { formatCost } from "../CostTool/formatCost";
import { formatNumber } from "../../i18n";
import t from "../../i18n/recipeScaler";
import { unitName } from "../../i18n/units";
import { formatFactor, formatScaled } from "./formatScaled";
import { modes, panShapes, panSizes, toBase, units } from "./scalerModel";

const text = t.target;

function PanFields({ id, title, pan, onChange }) {
  const change = (values) => onChange({ ...pan, ...values });
  const number = (name, label, suffix) => (
    <Field
      id={`${id}-${name}`}
      label={label}
      suffix={suffix}
      render={(props) => (
        <NumberInput
          {...props}
          maxLength={6}
          value={pan[name]}
          onChange={(e) => change({ [name]: e.target.value })}
        />
      )}
    />
  );

  return (
    <fieldset className={styles.pan}>
      <legend>{title}</legend>
      <Field
        id={`${id}-shape`}
        label={text.shape}
        className={styles.full}
        render={(props) => (
          <select
            {...props}
            value={pan.shape}
            onChange={(e) => change({ shape: e.target.value })}
          >
            {panShapes.map((shape) => (
              <option key={shape} value={shape}>
                {text.shapes[shape]}
              </option>
            ))}
          </select>
        )}
      />
      {!panSizes[pan.shape] &&
        number("a", pan.shape === "round" ? text.diameter : text.width, "cm")}
      {pan.shape === "rect" && number("b", text.length, "cm")}
      {number("count", text.count)}
    </fieldset>
  );
}

function IngredientFields({ recipe, onChange }) {
  const { limit, ingredients } = recipe;
  const usable = ingredients.filter(
    ({ name, quantity, unit }) => name.trim() && Number(quantity) > 0 && unit !== "toTaste"
  );
  const chosen = usable.find(({ id }) => id === limit.id);
  const sameKind = chosen
    ? units.filter((unit) => toBase(unit).base === toBase(chosen.unit).base)
    : [limit.unit];
  const change = (values) => onChange({ limit: { ...limit, ...values } });

  return (
    <div className={styles.fields}>
      <Field
        id="limit-ingredient"
        label={text.ingredient}
        className={styles.full}
        render={(props) => (
          <select
            {...props}
            value={chosen ? limit.id : ""}
            onChange={(e) => {
              const item = usable.find(({ id }) => id === e.target.value);
              change({ id: e.target.value, unit: item?.unit ?? "g" });
            }}
          >
            <option value="">{text.chooseIngredient}</option>
            {usable.map(({ id, name }) => (
              <option key={id} value={id}>
                {name}
              </option>
            ))}
          </select>
        )}
      />
      <Field
        id="limit-quantity"
        label={text.available}
        render={(props) => (
          <NumberInput
            {...props}
            maxLength={10}
            value={limit.quantity}
            onChange={(e) => change({ quantity: e.target.value })}
          />
        )}
      />
      <Field
        id="limit-unit"
        label={text.unit}
        render={(props) => (
          <select
            {...props}
            value={limit.unit}
            onChange={(e) => change({ unit: e.target.value })}
          >
            {sameKind.map((unit) => (
              <option key={unit} value={unit}>
                {unitName(unit)}
              </option>
            ))}
          </select>
        )}
      />
      <p className={styles.hint}>{text.ingredientHint}</p>
    </div>
  );
}

// What the user wants, and how much the recipe has to be multiplied
function TargetPanel({ recipe, result, cost, onChange }) {
  const { mode } = recipe;
  const r = t.result;

  return (
    <section className={styles.panel}>
      <h2>{text.title}</h2>

      <div className={styles.modes} role="group" aria-label={text.mode}>
        {modes.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={mode === name}
            onClick={() => onChange({ mode: name })}
          >
            {text.modes[name]}
          </button>
        ))}
      </div>

      {mode === "portions" && (
        <Field
          id="wanted"
          label={text.wanted}
          className={styles.wanted}
          render={(props) => (
            <NumberInput
              {...props}
              maxLength={6}
              placeholder="26"
              value={recipe.wanted}
              onChange={(e) => onChange({ wanted: e.target.value })}
            />
          )}
        />
      )}
      {mode === "pan" && (
        <>
          <PanFields
            id="pan-from"
            title={text.from}
            pan={recipe.panFrom}
            onChange={(panFrom) => onChange({ panFrom })}
          />
          <PanFields
            id="pan-to"
            title={text.to}
            pan={recipe.panTo}
            onChange={(panTo) => onChange({ panTo })}
          />
          <p className={styles.hint}>{text.panHint}</p>
        </>
      )}
      {mode === "ingredient" && <IngredientFields recipe={recipe} onChange={onChange} />}

      <div className={styles.band} role="status">
        {result.factor === null ? (
          <p>{r.waiting[mode]}</p>
        ) : (
          <>
            <p className={styles.bandLabel}>
              {r.factor}
              {result.portions !== null && (
                <strong>{r.portions(formatNumber(result.portions, 0, 1))}</strong>
              )}
            </p>
            <p className={styles.big}>{formatFactor(result.factor)}</p>
          </>
        )}
      </div>

      {(result.weight !== null || cost !== null) && (
        <dl className={styles.lines}>
          {result.weight !== null && (
            <div>
              <dt>{r.weight}</dt>
              <dd>{formatScaled(result.weight, "g")}</dd>
            </div>
          )}
          {result.portionWeight !== null && (
            <div>
              <dt>{r.portionWeight}</dt>
              <dd>{formatScaled(result.portionWeight, "g")}</dd>
            </div>
          )}
          {cost !== null && (
            <div>
              <dt>{r.cost}</dt>
              <dd>{formatCost(cost)}</dd>
            </div>
          )}
        </dl>
      )}
      {result.weight !== null && <p className={styles.hint}>{r.weightHint}</p>}
      {result.missing > 0 && <p className={styles.warning}>{r.missing(result.missing)}</p>}
      {result.isBigChange && <p className={styles.advice}>{r.bigChange}</p>}
    </section>
  );
}

export default TargetPanel;
