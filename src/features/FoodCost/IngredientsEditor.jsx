import styles from "./IngredientsEditor.module.css";
import { HiOutlineTrash, HiPlus } from "react-icons/hi";
import Field from "../../components/Field/Field";
import Button from "../../components/Button/Button";
import NumberInput from "../../components/NumberInput/NumberInput";
import { useRows } from "../CostTool/useRows";
import { createIngredient, priceUnit, units } from "./foodCostModel";
import t from "../../i18n/foodCost";
import { formatCost } from "../CostTool/formatCost";
import { formatDose, unitName } from "../../i18n/units";

const text = t.ingredients;

function IngredientsEditor({ ingredients, rows, onChange }) {
  const { removed, add, remove, undo, handleKeyDown } = useRows({
    items: ingredients,
    isBlank: (index) => rows[index].status === "empty",
    // most recipes repeat the same unit
    createItem: (last) => createIngredient({ unit: last?.unit ?? units[0] }),
    onChange,
  });

  function change(id, e) {
    const { name, value } = e.target;
    onChange((list) =>
      list.map((item) => (item.id === id ? { ...item, [name]: value } : item))
    );
  }

  return (
    <div>
      <div className={styles.head} aria-hidden="true">
        <span>{text.name}</span>
        <span>{text.quantity}</span>
        <span>{text.unit}</span>
        <span>{text.price}</span>
        <span>{text.waste}</span>
        <span className={styles.right}>{text.cost}</span>
      </div>

      <ol className={styles.list}>
        {ingredients.map((item, index) => {
          const row = rows[index];
          const missing = (field) => row.missing.includes(field);
          const label = item.name.trim() || text.row(index + 1);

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
                    onChange={(e) => change(item.id, e)}
                  />
                )}
              />
              <Field
                id={`quantity-${item.id}`}
                label={text.quantity}
                className={`${styles.quantity} ${missing("quantity") ? styles.missing : ""}`}
                render={(props) => (
                  <NumberInput
                    {...props}
                    name="quantity"
                    maxLength={10}
                    value={item.quantity}
                    onChange={(e) => change(item.id, e)}
                  />
                )}
              />
              <Field
                id={`unit-${item.id}`}
                label={text.unit}
                className={styles.unit}
                render={(props) => (
                  <select
                    {...props}
                    name="unit"
                    value={item.unit}
                    onChange={(e) => change(item.id, e)}
                  >
                    {units.map((unit) => (
                      <option key={unit} value={unit}>
                        {unitName(unit)}
                      </option>
                    ))}
                  </select>
                )}
              />
              <Field
                id={`price-${item.id}`}
                label={text.price}
                suffix={`€/${unitName(priceUnit(item.unit)).toLowerCase()}`}
                className={`${styles.price} ${missing("price") ? styles.missing : ""}`}
                render={(props) => (
                  <NumberInput
                    {...props}
                    name="price"
                    maxLength={10}
                    value={item.price}
                    onChange={(e) => change(item.id, e)}
                  />
                )}
              />
              <Field
                id={`waste-${item.id}`}
                label={text.waste}
                suffix="%"
                className={`${styles.waste} ${missing("waste") ? styles.missing : ""}`}
                render={(props) => (
                  <NumberInput
                    {...props}
                    name="waste"
                    maxLength={5}
                    placeholder="0"
                    value={item.waste}
                    onChange={(e) => change(item.id, e)}
                  />
                )}
              />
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
                <p className={`${styles.rowNote} ${styles.warning}`}>
                  {row.missing.map((field) => text.missing[field]).join(", ")}
                </p>
              )}
              {row.status === "ok" && row.waste > 0 && (
                <p className={styles.rowNote}>{text.toBuy(formatDose(row.gross, row.baseUnit))}</p>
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

export default IngredientsEditor;
