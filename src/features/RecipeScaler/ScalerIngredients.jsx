import styles from "./ScalerIngredients.module.css";
import { useEffect, useRef, useState } from "react";
import { HiOutlineTrash, HiPlus } from "react-icons/hi";
import Button from "../../components/Button/Button";
import NumberInput from "../../components/NumberInput/NumberInput";
import Field from "../../components/Field/Field";
import t from "../../i18n/recipeScaler";
import { unitName } from "../../i18n/units";
import { formatScaled } from "./formatScaled";
import { createItem, units } from "./scalerModel";

const text = t.ingredients;

function getNote(row) {
  if (row.status === "missing") return text.missing;
  if (row.isUneven) return text.uneven(Math.floor(row.scaled), Math.ceil(row.scaled));
  if (row.gross) return text.toBuy(formatScaled(row.gross, row.base));
  return null;
}

function getDose(row) {
  if (row.status === "toTaste") return unitName("toTaste");
  if (row.status !== "ok" || row.scaled === null) return "—";
  return formatScaled(row.scaled, row.base);
}

// Every row has the dose of the recipe and, next to it, the new one
function ScalerIngredients({ ingredients, rows, onChange }) {
  const [removed, setRemoved] = useState(null);
  // id of the ingredient whose name must receive the cursor
  const focusRef = useRef(null);

  useEffect(() => {
    if (!focusRef.current) return;
    document.getElementById(`name-${focusRef.current}`)?.focus();
    focusRef.current = null;
  }, [ingredients]);

  function change(id, values) {
    onChange((list) =>
      list.map((item) => (item.id === id ? { ...item, ...values } : item))
    );
  }

  function add() {
    const item = createItem();
    focusRef.current = item.id;
    setRemoved(null);
    onChange((list) => [...list, item]);
  }

  function remove(index) {
    const item = ingredients[index];
    const neighbour = ingredients[index + 1] ?? ingredients[index - 1];
    const replacement = neighbour ? null : createItem();
    focusRef.current = (neighbour ?? replacement).id;
    setRemoved(rows[index].status === "empty" ? null : { item, index });
    onChange((list) =>
      replacement ? [replacement] : list.filter(({ id }) => id !== item.id)
    );
  }

  function undo() {
    focusRef.current = removed.item.id;
    onChange((list) => [
      ...list.slice(0, removed.index),
      removed.item,
      ...list.slice(removed.index),
    ]);
    setRemoved(null);
  }

  // Enter goes to the next ingredient, like in a spreadsheet
  function handleKeyDown(e, index) {
    if (e.key !== "Enter" || e.target.tagName !== "INPUT") return;
    e.preventDefault();
    const next = ingredients[index + 1];
    if (next) document.getElementById(`name-${next.id}`).focus();
    else add();
  }

  return (
    <div>
      <div className={styles.head} aria-hidden="true">
        <span>{text.name}</span>
        <span>{text.quantity}</span>
        <span>{text.unit}</span>
        <span>{text.fixed}</span>
        <span className={styles.right}>{text.scaled}</span>
        <span />
      </div>

      <ol className={styles.list}>
        {ingredients.map((item, index) => {
          const row = rows[index];
          const label = item.name.trim() || text.row(index + 1);
          const note = getNote(row);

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
                    type="text"
                    maxLength={80}
                    autoComplete="off"
                    placeholder={text.row(index + 1)}
                    value={item.name}
                    onChange={(e) => change(item.id, { name: e.target.value })}
                  />
                )}
              />
              <Field
                id={`quantity-${item.id}`}
                label={text.quantity}
                className={`${styles.quantity} ${
                  row.status === "missing" ? styles.missing : ""
                }`}
                render={(props) => (
                  <NumberInput
                    {...props}
                    maxLength={10}
                    disabled={item.unit === "toTaste"}
                    value={item.unit === "toTaste" ? "" : item.quantity}
                    onChange={(e) => change(item.id, { quantity: e.target.value })}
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
                    value={item.unit}
                    onChange={(e) => change(item.id, { unit: e.target.value })}
                  >
                    {units.map((unit) => (
                      <option key={unit} value={unit}>
                        {unitName(unit)}
                      </option>
                    ))}
                  </select>
                )}
              />
              <label className={styles.fixed}>
                <input
                  type="checkbox"
                  checked={item.fixed}
                  disabled={item.unit === "toTaste"}
                  onChange={(e) => change(item.id, { fixed: e.target.checked })}
                />
                <span>{text.fixed}</span>
              </label>
              <p className={styles.scaled}>
                <span className={styles.scaledLabel}>{text.scaled} </span>
                {getDose(row)}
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
              {note && (
                <p
                  className={`${styles.note} ${
                    row.status === "missing" ? styles.warning : ""
                  }`}
                >
                  {note}
                </p>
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

export default ScalerIngredients;
