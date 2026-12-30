import styles from "./QuoteRows.module.css";
import { HiOutlineTrash } from "react-icons/hi";
import Button from "../../components/Button/Button";
import Field from "../../components/Field/Field";
import NumberInput from "../../components/NumberInput/NumberInput";
import t from "../../i18n/quote";
import { formatCost } from "../CostTool/formatCost";
import { useRows } from "../CostTool/useRows";
import { courses, createMenuItem, getItemCost } from "./quoteModel";

const text = t.menu;

// The dishes and the drinks of the event, from the saved sheets or by hand
function MenuEditor({ items, rows, library, onChange }) {
  const { removed, add, remove, undo, handleKeyDown } = useRows({
    items,
    isBlank: (index) => rows[index].status === "empty",
    createItem: (last) => createMenuItem({ course: last?.course }),
    onChange,
  });

  function addSheet(source, sheetId) {
    const sheet = library[source].find(({ id }) => id === sheetId);
    if (!sheet) return;
    const item = createMenuItem({
      source,
      sheetId,
      name: sheet.name.trim(),
      course: source === "drink" ? "drinks" : "other",
    });
    // the cost is also written here, in case the sheet is deleted one day
    const cost = getItemCost(item, library);
    item.cost = cost === null ? "" : String(Number(cost.toFixed(4)));
    onChange((list) => [
      ...list.filter(({ name, cost, sheetId }) => name.trim() || cost || sheetId),
      item,
    ]);
  }

  return (
    <div>
      <ol className={styles.list}>
        {items.map((item, index) => {
          const row = rows[index];
          const label = item.name.trim() || text.row(index + 1);
          const isLinked = library[item.source]?.some(({ id }) => id === item.sheetId);
          const handleChange = (e) => {
            const { name, value } = e.target;
            onChange((list) =>
              list.map((old) => (old.id === item.id ? { ...old, [name]: value } : old))
            );
          };

          return (
            <li
              key={item.id}
              className={`${styles.row} ${styles.menuRow}`}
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
              <Field
                id={`course-${item.id}`}
                label={text.course}
                render={(props) => (
                  <select {...props} name="course" value={item.course} onChange={handleChange}>
                    {courses.map((course) => (
                      <option key={course} value={course}>
                        {text.courses[course]}
                      </option>
                    ))}
                  </select>
                )}
              />
              <Field
                id={`quantity-${item.id}`}
                label={text.quantity}
                render={(props) => (
                  <NumberInput
                    {...props}
                    name="quantity"
                    maxLength={6}
                    value={item.quantity}
                    onChange={handleChange}
                  />
                )}
              />
              {isLinked && row.cost !== null ? (
                <p className={styles.linked}>
                  <span>{text.cost}</span>
                  <strong>{formatCost(row.cost)}</strong> {text.fromSheet}
                </p>
              ) : (
                <Field
                  id={`cost-${item.id}`}
                  label={text.cost}
                  suffix="€"
                  render={(props) => (
                    <NumberInput
                      {...props}
                      name="cost"
                      maxLength={10}
                      value={item.cost}
                      onChange={handleChange}
                    />
                  )}
                />
              )}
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
              {item.source && !isLinked && row.status === "ok" && (
                <p className={styles.note}>{text.deleted}</p>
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

      <div className={styles.add}>
        {[
          ["food", text.addFood],
          ["drink", text.addDrink],
        ].map(
          ([source, title]) =>
            library[source].length > 0 && (
              // it goes back to the title, so the same sheet can be added again
              <select
                key={source}
                aria-label={title}
                value=""
                onChange={(e) => addSheet(source, e.target.value)}
              >
                <option value="">+ {title}</option>
                {library[source].map(({ id, name }) => (
                  <option key={id} value={id}>
                    {name.trim() || t.noName}
                  </option>
                ))}
              </select>
            )
        )}
        <Button type="add" htmlType="button" onClick={add}>
          + {text.addOther}
        </Button>
      </div>
    </div>
  );
}

export default MenuEditor;
