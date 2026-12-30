import styles from "./RecipeStart.module.css";
import { useState } from "react";
import toast from "react-hot-toast";
import Button from "../../components/Button/Button";
import t from "../../i18n/recipeScaler";
import { parseRecipe } from "./parseRecipe";

const text = t.start;

// The quick ways to fill the page: a saved sheet, a pasted recipe, an example
function RecipeStart({ sheets, isEmpty, onOpen, onPaste, onExample, onClear }) {
  const [isPasting, setIsPasting] = useState(false);
  const [pasted, setPasted] = useState("");

  function handlePaste(e) {
    e.preventDefault();
    const items = parseRecipe(pasted);
    if (items.length === 0) {
      toast.error(t.paste.nothing);
      return;
    }
    onPaste(items);
    const missing = items.filter(({ quantity, unit }) => !quantity && unit !== "toTaste");
    toast.success(t.paste.done(items.length, missing.length));
    setPasted("");
    setIsPasting(false);
  }

  return (
    <div className={styles.start}>
      <div className={styles.buttons}>
        {sheets.length > 0 && (
          // it goes back to the first line, so the same sheet can be opened again
          <select
            aria-label={text.open}
            value=""
            onChange={(e) => onOpen(sheets.find(({ id }) => id === e.target.value))}
          >
            <option value="">{text.open}</option>
            {sheets.map(({ id, name }) => (
              <option key={id} value={id}>
                {name.trim() || t.noName}
              </option>
            ))}
          </select>
        )}
        <button
          type="button"
          aria-expanded={isPasting}
          onClick={() => setIsPasting(!isPasting)}
        >
          {text.paste}
        </button>
        {isEmpty ? (
          <button type="button" onClick={onExample}>
            {text.example}
          </button>
        ) : (
          <button type="button" onClick={onClear}>
            {text.clear}
          </button>
        )}
      </div>

      {isPasting && (
        <form className={styles.paste} onSubmit={handlePaste}>
          <label htmlFor="pasted-recipe">{t.paste.title}</label>
          <textarea
            id="pasted-recipe"
            aria-describedby="pasted-hint"
            rows={7}
            maxLength={10000}
            autoFocus
            placeholder={t.paste.placeholder}
            value={pasted}
            onChange={(e) => setPasted(e.target.value)}
          />
          <p id="pasted-hint">{t.paste.hint}</p>
          <div className={styles.buttons}>
            <Button type="submit" htmlType="submit">
              {t.paste.add}
            </Button>
            <button type="button" onClick={() => setIsPasting(false)}>
              {t.paste.cancel}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export default RecipeStart;
