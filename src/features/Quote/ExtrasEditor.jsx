import styles from "./QuoteRows.module.css";
import { HiOutlineTrash } from "react-icons/hi";
import Button from "../../components/Button/Button";
import Field from "../../components/Field/Field";
import NumberInput from "../../components/NumberInput/NumberInput";
import t from "../../i18n/quote";
import { useRows } from "../CostTool/useRows";
import { createExtra } from "./quoteModel";

const text = t.extras;
const numbers = [
  { name: "quantity" },
  { name: "cost", suffix: "€" },
  { name: "price", suffix: "€" },
];

// Staff, room, music: what is not food. Without a price it is included in the menu
function ExtrasEditor({ items, rows, vat, onChange }) {
  const { removed, add, remove, undo, handleKeyDown } = useRows({
    items,
    isBlank: (index) => rows[index].status === "empty",
    createItem: () => createExtra(),
    onChange,
  });

  return (
    <div>
      <ol className={styles.list}>
        {items.map((item, index) => {
          const row = rows[index];
          const label = item.name.trim() || text.row(index + 1);
          const isSold = Number(item.price) > 0;
          const change = (name, value) =>
            onChange((list) =>
              list.map((old) => (old.id === item.id ? { ...old, [name]: value } : old))
            );
          const handleChange = (e) => change(e.target.name, e.target.value);

          return (
            <li
              key={item.id}
              className={`${styles.row} ${styles.extraRow}`}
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
              {numbers.map(({ name, suffix }) => (
                <Field
                  key={name}
                  id={`${name}-${item.id}`}
                  label={text[name]}
                  suffix={suffix}
                  render={(props) => (
                    <NumberInput
                      {...props}
                      name={name}
                      maxLength={10}
                      value={item[name]}
                      onChange={handleChange}
                    />
                  )}
                />
              ))}
              {isSold && (
                <Field
                  id={`vat-${item.id}`}
                  label={text.vat}
                  suffix="%"
                  render={(props) => (
                    <NumberInput
                      {...props}
                      name="vat"
                      maxLength={5}
                      placeholder={vat || "0"}
                      value={item.vat}
                      onChange={handleChange}
                    />
                  )}
                />
              )}
              <div className={styles.checks}>
                <label>
                  <input
                    type="checkbox"
                    checked={item.perGuest}
                    onChange={(e) => change("perGuest", e.target.checked)}
                  />
                  {text.perGuest}
                </label>
                {!isSold && (
                  <label>
                    <input
                      type="checkbox"
                      checked={item.isShown}
                      onChange={(e) => change("isShown", e.target.checked)}
                    />
                    {text.isShown}
                  </label>
                )}
              </div>
              <button
                type="button"
                className={styles.remove}
                aria-label={t.remove(label)}
                title={t.remove(label)}
                onClick={() => remove(index)}
              >
                <HiOutlineTrash aria-hidden="true" />
              </button>
              {row.status === "incomplete" && (
                <p className={`${styles.note} ${styles.warning}`}>{text.missing}</p>
              )}
            </li>
          );
        })}
      </ol>

      <div role="status">
        {removed && (
          <p className={styles.removed}>
            {t.removed(removed.item.name.trim() || text.row(removed.index + 1))}{" "}
            <button type="button" onClick={undo}>
              {t.undo}
            </button>
          </p>
        )}
      </div>

      <Button type="add" htmlType="button" onClick={add}>
        + {text.add}
      </Button>
    </div>
  );
}

export default ExtrasEditor;
