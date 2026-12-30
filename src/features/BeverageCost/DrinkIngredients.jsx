import styles from "./DrinkIngredients.module.css";
import { HiOutlineTrash, HiPlus } from "react-icons/hi";
import Button from "../../components/Button/Button";
import Field from "../../components/Field/Field";
import NumberInput from "../../components/NumberInput/NumberInput";
import t from "../../i18n/beverageCost";
import { unitName } from "../../i18n/units";
import { formatCost } from "../CostTool/formatCost";
import { useRows } from "../CostTool/useRows";
import { changeUnit, createItem, getPackUnits, units } from "./beverageModel";

const text = t.ingredients;

// Like the ingredients of the food cost, with the pack in place of the price per kilo
function DrinkIngredients({ ingredients, rows, onChange }) {
  const { removed, add, remove, undo, handleKeyDown } = useRows({
    items: ingredients,
    isBlank: (index) => rows[index].status === "empty",
    createItem: () => createItem(),
    onChange,
  });

  function change(id, edit) {
    onChange((list) => list.map((item) => (item.id === id ? edit(item) : item)));
  }

  return (
    <div className={styles.editor}>
      <div className={styles.head} aria-hidden="true">
        <span>{text.name}</span>
        <span className={styles.wide}>{text.quantity}</span>
        <span>{text.packPrice}</span>
        <span className={styles.wide}>{text.packSize}</span>
        <span>{text.waste}</span>
        <span className={styles.right}>{text.cost}</span>
      </div>

      <ol className={styles.list}>
        {ingredients.map((item, index) => {
          const row = rows[index];
          const label = item.name.trim() || text.row(index + 1);
          const handleChange = (e) =>
            change(item.id, (old) => ({ ...old, [e.target.name]: e.target.value }));
          const number = (name, props = {}) => (
            <Field
              id={`${name}-${item.id}`}
              label={text[name]}
              suffix={props.suffix}
              className={`${styles[name]} ${
                row.missing?.includes(name) ? styles.missing : ""
              }`}
              render={(fieldProps) => (
                <NumberInput
                  {...fieldProps}
                  name={name}
                  maxLength={10}
                  placeholder={props.placeholder}
                  value={item[name]}
                  onChange={handleChange}
                />
              )}
            />
          );
          const select = (name, options, onSelect) => (
            <Field
              id={`${name}-${item.id}`}
              label={text[name]}
              className={styles[name]}
              render={(fieldProps) => (
                <select {...fieldProps} value={item[name]} onChange={onSelect} name={name}>
                  {options.map((unit) => (
                    <option key={unit} value={unit}>
                      {unitName(unit)}
                    </option>
                  ))}
                </select>
              )}
            />
          );

          return (
            <li
              key={item.id}
              className={styles.row}
              aria-label={text.row(index + 1)}
              onKeyDown={(e) => handleKeyDown(e, index)}
            >
              <Field
                id={`name-${item.id}`}
                label={text.name}
                className={styles.name}
                render={(props) => (
                  <input
                    {...props}
                    name="name"
                    type="text"
                    maxLength={80}
                    autoComplete="off"
                    placeholder={text.row(index + 1)}
                    value={item.name}
                    onChange={handleChange}
                  />
                )}
              />
              {number("quantity")}
              {select("unit", units, (e) =>
                change(item.id, (old) => changeUnit(old, e.target.value))
              )}
              {number("packPrice", { suffix: "€" })}
              {number("packSize")}
              {select("packUnit", getPackUnits(item.unit), handleChange)}
              {number("waste", { suffix: "%", placeholder: "0" })}
              <p className={styles.cost}>
                <span className={styles.costLabel}>{text.cost} </span>
                {row.status === "ok" ? formatCost(row.cost) : "—"}
              </p>
              <button
                type="button"
                className={styles.remove}
                aria-label={text.remove(label)}
                title={text.remove(label)}
                onClick={() => remove(index)}
              >
                <HiOutlineTrash aria-hidden="true" />
              </button>

              {row.status === "incomplete" && (
                <p className={`${styles.note} ${styles.warning}`}>
                  {row.missing.map((field) => text.missing[field]).join(", ")}
                </p>
              )}
              {row.status === "ok" && row.drinks > 0 && (
                <p className={styles.note}>{text.drinks(row.drinks)}</p>
              )}
            </li>
          );
        })}
      </ol>

      <div role="status">
        {removed && (
          <p className={styles.removed}>
            {text.removed(removed.item.name.trim() || text.row(removed.index + 1))}{" "}
            <button type="button" onClick={undo}>
              {text.undo}
            </button>
          </p>
        )}
      </div>

      <Button type="add" htmlType="button" onClick={add}>
        <HiPlus aria-hidden="true" />
        &nbsp;{text.add}
      </Button>
    </div>
  );
}

export default DrinkIngredients;
