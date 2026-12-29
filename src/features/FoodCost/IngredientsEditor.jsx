import styles from "./IngredientsEditor.module.css";
import { useEffect, useRef, useState } from "react";
import { HiOutlineTrash, HiPlus } from "react-icons/hi";
import Field from "./Field";
import Button from "../../components/Button/Button";
import NumberInput from "../../components/NumberInput/NumberInput";
import { createIngredient, priceUnit, units } from "./foodCostModel";
import t from "../../i18n/foodCost";
import { formatCost } from "./formatCost";
import { formatDose, unitName } from "../../i18n/units";

const text = t.ingredients;

function IngredientsEditor({ ingredients, rows, onChange }) {
  const [removed, setRemoved] = useState(null);
  // id of the ingredient whose name must receive the cursor
  const focusRef = useRef(null);

  useEffect(() => {
    if (!focusRef.current) return;
    document.getElementById(`name-${focusRef.current}`)?.focus();
    focusRef.current = null;
  }, [ingredients]);

  function change(id, e) {
    const { name, value } = e.target;
    onChange((list) =>
      list.map((item) => (item.id === id ? { ...item, [name]: value } : item))
    );
  }

  function add() {
    const item = createIngredient({
      // most recipes repeat the same unit
      unit: ingredients[ingredients.length - 1]?.unit ?? units[0],
    });
    focusRef.current = item.id;
    setRemoved(null);
    onChange((list) => [...list, item]);
  }

  function remove(index) {
    const item = ingredients[index];
    const isBlank = rows[index].status === "empty";
    const neighbour = ingredients[index + 1] ?? ingredients[index - 1];
    const replacement = neighbour ? null : createIngredient();
    focusRef.current = (neighbour ?? replacement).id;
    setRemoved(isBlank ? null : { item, index });
    onChange((list) =>
      replacement ? [replacement] : list.filter(({ id }) => id !== item.id)
    );
  }

  function undo() {
    focusRef.current = removed.item.id;
    onChange((list) => {
      const next = [...list];
      next.splice(removed.index, 0, removed.item);
      return next;
    });
    setRemoved(null);
  }

  // Enter goes to the next ingredient, and creates it after the last one
  function handleKeyDown(e, index) {
    if (e.key !== "Enter" || e.target.tagName !== "INPUT") return;
    e.preventDefault();
    const next = ingredients[index + 1];
    if (next) document.getElementById(`name-${next.id}`)?.focus();
    else add();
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
