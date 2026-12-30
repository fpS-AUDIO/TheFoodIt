import test from "node:test";
import assert from "node:assert/strict";
import { createBackup, createSheet, readBackup } from "../FoodCost/foodCostModel.js";
import { createItem, createRecipe } from "../RecipeScaler/scalerModel.js";
import { cleanDefaults, createFullBackup, readFullBackup } from "./fullBackup.js";

const sheet = createSheet({ id: "a", name: "Carbonara", portions: "4" });
const recipe = createRecipe({ name: "Frolla", ingredients: [createItem({ name: "Farina" })] });
const everything = { sheets: [sheet], recipe, theme: "dark", defaults: { vat: "10", target: "28" } };

test("the full backup comes back complete", () => {
  const backup = readFullBackup(createFullBackup(everything));
  assert.equal(backup.sheets[0].name, "Carbonara");
  assert.equal(backup.recipe.name, "Frolla");
  assert.equal(backup.theme, "dark");
  assert.deepEqual(backup.defaults, { vat: "10", target: "28" });
});

test("the two kinds of backup work in both pages", () => {
  const onlySheets = readFullBackup(createBackup([sheet]));
  assert.equal(onlySheets.sheets.length, 1);
  assert.deepEqual([onlySheets.recipe, onlySheets.theme, onlySheets.defaults], [null, null, null]);
  assert.equal(readBackup(createFullBackup(everything)).length, 1);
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
  assert.deepEqual(cleanDefaults({ vat: "10", target: "32.5" }), { vat: "10", target: "32.5" });
  assert.deepEqual(cleanDefaults({ vat: "120", target: "0" }), { vat: "", target: "" });
  assert.deepEqual(cleanDefaults({ vat: "abc", target: null }), { vat: "", target: "" });
  assert.deepEqual(cleanDefaults(null), { vat: "", target: "" });
});
