import styles from "./RecipeScaler.module.css";
import { useEffect, useMemo, useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

// general components
import Button from "../../components/Button/Button";
import Disclairmer from "../../components/Disclairmer/Disclairmer";
import NumberInput from "../../components/NumberInput/NumberInput";

// feature components
import Field from "../../components/Field/Field";
import { calculateSheet } from "../../features/FoodCost/foodCostModel";
import { foodCostStorage } from "../../features/FoodCost/foodCostStorage";
import { readDefaults } from "../../features/Settings/defaultsStorage";
import KitchenMode from "../../features/RecipeScaler/KitchenMode";
import RecipeStart from "../../features/RecipeScaler/RecipeStart";
import ScalerIngredients from "../../features/RecipeScaler/ScalerIngredients";
import TargetPanel from "../../features/RecipeScaler/TargetPanel";
import { formatFactor, formatScaled } from "../../features/RecipeScaler/formatScaled";
import {
  calculateRecipe,
  cleanRecipe,
  createItem,
  createRecipe,
  isRecipeEmpty,
  recipeFromSheet,
  recipeToSheet,
} from "../../features/RecipeScaler/scalerModel";
import { readRecipe, saveRecipe } from "../../features/RecipeScaler/scalerStorage";

// texts
import t from "../../i18n/recipeScaler";
import { formatNumber } from "../../i18n";
import { unitName } from "../../i18n/units";

// How it works: "recipe" is what the user writes. Every change recalculates the
// doses at once (scalerModel.js) and is saved in the browser (scalerStorage.js).
function RecipeScaler() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState(readRecipe);
  const [sheets] = useState(foodCostStorage.read);
  const [isWeighing, setIsWeighing] = useState(false);

  const result = useMemo(() => calculateRecipe(recipe), [recipe]);
  const isReady = result.factor !== null && result.count > 0 && result.missing === 0;
  const isEmpty = isRecipeEmpty(recipe);
  const portionsText =
    result.portions === null
      ? null
      : t.result.portions(formatNumber(result.portions, 0, 1));

  // ----- saving -----

  const isFirstRef = useRef(true);
  useEffect(() => {
    if (isFirstRef.current) {
      isFirstRef.current = false;
      return;
    }
    saveRecipe(recipe, dispatch);
  }, [recipe, dispatch]);

  // ----- changes -----

  const change = (values) => setRecipe((current) => ({ ...current, ...values }));

  // before losing what is on the screen
  const canReplace = () => isEmpty || window.confirm(t.start.replaceConfirm);

  function handleOpen(sheet) {
    if (!sheet || !canReplace()) return;
    setRecipe({ ...recipeFromSheet(sheet), wanted: recipe.wanted });
  }

  function handlePaste(items) {
    setRecipe((current) => {
      const written = current.ingredients.filter(
        ({ name, quantity }) => name.trim() || quantity
      );
      return { ...current, ingredients: [...written, ...items.map(createItem)] };
    });
  }

  function handleClear() {
    if (window.confirm(t.start.clearConfirm)) setRecipe(createRecipe());
  }

  // ----- the new sheet, for the cost and for the food cost page -----

  function getSheet() {
    const name = recipe.name.trim() || t.noName;
    const defaults = readDefaults();
    // a recipe that doesn't come from a sheet takes the usual values
    const sheet = recipe.sheet ?? { vat: defaults.vat, target: defaults.target || "30" };
    return recipeToSheet({ ...recipe, sheet }, result, {
      name: t.sheet.name(name, portionsText).slice(0, 80),
      toTaste: t.sheet.toTaste,
    });
  }

  // only when every ingredient has its price
  function getCost() {
    if (!isReady || !recipe.ingredients.some(({ price }) => price)) return null;
    const { totalCost, incomplete } = calculateSheet(getSheet());
    return incomplete === 0 ? totalCost : null;
  }

  // ----- actions -----

  const doses = recipe.ingredients.flatMap((item, index) => {
    const row = result.rows[index];
    const name = item.name.trim() || t.ingredients.row(index + 1);
    if (row.status === "toTaste") return { id: item.id, name, dose: unitName("toTaste") };
    if (row.status !== "ok" || row.scaled === null) return [];
    return { id: item.id, name, dose: formatScaled(row.scaled, row.base) };
  });

  function whenReady(action) {
    if (isReady) return action();
    toast.error(t.actions.needData);
    const missing = result.rows.find(({ status }) => status === "missing");
    if (missing) document.getElementById(`quantity-${missing.id}`).focus();
  }

  async function handleCopy() {
    const title = [recipe.name.trim() || t.noName, portionsText].filter(Boolean).join(", ");
    const list = doses.map(({ name, dose }) => `- ${name}: ${dose}`);
    try {
      await navigator.clipboard.writeText([title, ...list].join("\n"));
      toast.success(t.actions.copied);
    } catch {
      toast.error(t.actions.copyError);
    }
  }

  async function handlePdf() {
    try {
      // the PDF library is heavy: it is downloaded only when needed
      const { createScalerPdf } = await import("../../features/RecipeScaler/scalerPdf");
      const { hasUnknownCharacters } = await createScalerPdf(recipe, result);
      if (hasUnknownCharacters) toast(t.pdf.characters);
    } catch {
      toast.error(t.pdf.error);
    }
  }

  function handleSave() {
    const sheet = getSheet();
    if (!foodCostStorage.save(sheet, dispatch).some(({ id }) => id === sheet.id)) {
      toast.error(t.actions.saveError);
      return;
    }
    // the food cost page opens the most recent sheet: this one
    navigate("/foodcost");
    toast.success(t.actions.saved(sheet.name));
  }

  return (
    <div className={styles.page}>
      <div className={styles.intro}>
        <h1>{t.title}</h1>
        <p>{t.intro}</p>
      </div>

      <RecipeStart
        sheets={sheets}
        isEmpty={isEmpty}
        onOpen={handleOpen}
        onPaste={handlePaste}
        onExample={() => setRecipe(cleanRecipe(t.example))}
        onClear={handleClear}
      />

      <div className={styles.columns}>
        <section className={`${styles.section} ${styles.recipe}`}>
          <h2>{t.recipe.title}</h2>
          <div className={styles.fields}>
            <Field
              id="recipe-name"
              label={t.recipe.name}
              render={(props) => (
                <input
                  {...props}
                  type="text"
                  maxLength={80}
                  autoComplete="off"
                  placeholder={t.recipe.namePlaceholder}
                  value={recipe.name}
                  onChange={(e) => change({ name: e.target.value })}
                />
              )}
            />
            <Field
              id="recipe-portions"
              label={t.recipe.portions}
              render={(props) => (
                <NumberInput
                  {...props}
                  maxLength={6}
                  placeholder="4"
                  value={recipe.portions}
                  onChange={(e) => change({ portions: e.target.value })}
                />
              )}
            />
          </div>
        </section>

        <section className={`${styles.section} ${styles.ingredients}`}>
          <h2>{t.ingredients.title}</h2>
          <p className={styles.hint}>{t.ingredients.hint}</p>
          <ScalerIngredients
            ingredients={recipe.ingredients}
            rows={result.rows}
            onChange={(edit) =>
              setRecipe((current) => ({
                ...current,
                ingredients: edit(current.ingredients),
              }))
            }
          />
        </section>

        <div className={styles.side}>
          <div id="target" className={styles.target}>
            <TargetPanel
              recipe={recipe}
              result={result}
              cost={getCost()}
              onChange={change}
            />
          </div>
          <div className={styles.actions}>
            <Button
              type="submitLarge"
              htmlType="button"
              onClick={() => whenReady(() => setIsWeighing(true))}
            >
              {t.actions.kitchen}
            </Button>
            <Button type="add" htmlType="button" onClick={() => whenReady(handlePdf)}>
              {t.actions.pdf}
            </Button>
            <Button type="add" htmlType="button" onClick={() => whenReady(handleCopy)}>
              {t.actions.copy}
            </Button>
            <Button type="add" htmlType="button" onClick={() => whenReady(handleSave)}>
              {t.actions.save}
            </Button>
            <p>
              {t.actions.saveHint} {t.actions.draft}
            </p>
          </div>
        </div>
      </div>

      {isReady && (
        <div className={styles.bar}>
          <a href="#target">
            × {formatFactor(result.factor)}
            {portionsText && <span>{portionsText}</span>}
          </a>
          <button type="button" onClick={() => setIsWeighing(true)}>
            {t.actions.kitchen}
          </button>
        </div>
      )}

      <Disclairmer message={t.disclaimer} />

      {isWeighing && (
        <KitchenMode
          title={recipe.name.trim() || t.kitchen.title}
          subtitle={[portionsText, `× ${formatFactor(result.factor)}`]
            .filter(Boolean)
            .join(", ")}
          items={doses}
          onClose={() => setIsWeighing(false)}
        />
      )}
    </div>
  );
}

export default RecipeScaler;
