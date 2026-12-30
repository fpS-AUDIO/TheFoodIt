// The backup with everything the site keeps: food cost sheets, the recipe of
// the scaler and the preferences. Only data here, checked with "npm test".
import {
  FULL_BACKUP_TYPE,
  readBackup,
} from "../FoodCost/foodCostModel.js";
import { cleanRecipe, isRecipeEmpty } from "../RecipeScaler/scalerModel.js";

const themes = ["auto", "light", "dark"];

function percent(value, max) {
  const text = String(value ?? "").trim().replace(",", ".");
  const number = Number(text);
  return /^\d{1,3}(\.\d{0,2})?$/.test(text) && number > 0 && number <= max ? text : "";
}

// VAT and target that fill every new sheet. Empty = not chosen.
export function cleanDefaults(data) {
  return { vat: percent(data?.vat, 99), target: percent(data?.target, 100) };
}

export function createFullBackup({ sheets, recipe, theme, defaults }) {
  return JSON.stringify(
    {
      type: FULL_BACKUP_TYPE,
      version: 1,
      exportedAt: new Date().toISOString(),
      sheets,
      recipe: isRecipeEmpty(recipe) ? null : recipe,
      preferences: { theme, defaults },
    },
    null,
    2
  );
}

// null = not a backup of the site. A backup with only the sheets is fine too:
// then the other parts are null and nothing changes for them.
export function readFullBackup(fileText) {
  const sheets = readBackup(fileText);
  if (!sheets) return null;
  const data = JSON.parse(fileText);
  const recipe = data.recipe ? cleanRecipe(data.recipe) : null;
  return {
    sheets,
    recipe: recipe && !isRecipeEmpty(recipe) ? recipe : null,
    theme: themes.includes(data.preferences?.theme) ? data.preferences.theme : null,
    defaults: data.preferences?.defaults ? cleanDefaults(data.preferences.defaults) : null,
  };
}

