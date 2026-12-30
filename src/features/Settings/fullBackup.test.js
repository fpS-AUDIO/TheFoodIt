import test from "node:test";
import assert from "node:assert/strict";
import { createBackup, createSheet, readBackup } from "../FoodCost/foodCostModel.js";
import {
  BEVERAGE_BACKUP_TYPE,
  createDrink,
  readDrinksBackup,
} from "../BeverageCost/beverageModel.js";
import { createItem, createRecipe } from "../RecipeScaler/scalerModel.js";
import { createQuote } from "../Quote/quoteModel.js";
import { cleanDefaults, createFullBackup, readFullBackup } from "./fullBackup.js";

const sheet = createSheet({ id: "a", name: "Carbonara", portions: "4" });
const recipe = createRecipe({ name: "Frolla", ingredients: [createItem({ name: "Farina" })] });
const drink = createDrink({ id: "b", name: "Gin tonic" });
const everything = {
  sheets: [sheet],
  drinks: [drink],
  quotes: [createQuote({ name: "Cena" })],
  recipe,
  theme: "dark",
  defaults: { vat: "10", target: "28", beverageTarget: "18" },
};

test("the full backup comes back complete", () => {
  const backup = readFullBackup(createFullBackup(everything));
  assert.equal(backup.sheets[0].name, "Carbonara");
  assert.equal(backup.drinks[0].name, "Gin tonic");
  assert.equal(backup.quotes[0].name, "Cena");
  assert.equal(backup.recipe.name, "Frolla");
  assert.equal(backup.theme, "dark");
  assert.deepEqual(backup.defaults, everything.defaults);
});

test("the backup of one page works in the settings, and the full one in every page", () => {
  const onlySheets = readFullBackup(createBackup([sheet]));
  assert.equal(onlySheets.sheets.length, 1);
  assert.deepEqual([onlySheets.recipe, onlySheets.theme, onlySheets.defaults], [null, null, null]);
  const onlyDrinks = readFullBackup(createBackup([drink], BEVERAGE_BACKUP_TYPE));
  assert.deepEqual([onlyDrinks.sheets.length, onlyDrinks.drinks.length], [0, 1]);
  assert.equal(readBackup(createFullBackup(everything)).length, 1);
  assert.equal(readDrinksBackup(createFullBackup(everything)).length, 1);
  // the full backups made before the beverage cost
  const old = JSON.stringify({ type: "thefoodit-backup", version: 1, sheets: [sheet] });
  assert.deepEqual([readFullBackup(old).sheets.length, readFullBackup(old).drinks.length], [1, 0]);
});

test("other files and damaged data are refused or cleaned", () => {
  assert.equal(readFullBackup("ciao"), null);
  assert.equal(readFullBackup('{"type":"other","sheets":[]}'), null);
  assert.equal(readFullBackup("null"), null);
  const empty = createFullBackup({ ...everything, recipe: createRecipe(), theme: "blue" });
  assert.equal(readFullBackup(empty).recipe, null);
  assert.equal(readFullBackup(empty).theme, null);
});

test("usual values: only sensible percentages", () => {
  const empty = { vat: "", target: "", beverageTarget: "" };
  assert.deepEqual(cleanDefaults({ vat: "10", target: "32.5" }), { ...empty, vat: "10", target: "32.5" });
  assert.deepEqual(cleanDefaults({ vat: "120", target: "0", beverageTarget: "101" }), empty);
  assert.deepEqual(cleanDefaults({ vat: "abc", target: null }), empty);
  assert.deepEqual(cleanDefaults(null), empty);
});
