import test from "node:test";
import assert from "node:assert/strict";
import {
  calculateRecipe,
  cleanRecipe,
  createItem,
  createRecipe,
  recipeFromSheet,
  recipeToSheet,
  roundDose,
} from "./scalerModel.js";
import { parseRecipe } from "./parseRecipe.js";
import { cleanSheet } from "../FoodCost/foodCostModel.js";

const recipe = (values = {}) =>
  createRecipe({
    portions: "4",
    wanted: "26",
    ingredients: [
      createItem({ id: "a", name: "Spaghetti", quantity: "400" }),
      createItem({ id: "b", name: "Brodo", quantity: "0.5", unit: "l" }),
      createItem({ id: "c", name: "Alloro", quantity: "1", unit: "piece", fixed: true }),
      createItem({ id: "d", name: "Tuorli", quantity: "5", unit: "piece" }),
      createItem({ id: "e", name: "Sale", unit: "toTaste" }),
      createItem({ id: "f" }),
    ],
    ...values,
  });

test("by portions: every dose follows, the fixed ones don't", () => {
  const { factor, rows, portions, weight, portionWeight, missing } = calculateRecipe(recipe());
  assert.equal(factor, 6.5);
  assert.equal(portions, 26);
  assert.deepEqual(rows.map(({ scaled }) => scaled), [2600, 3250, 1, 32.5, undefined, undefined]);
  assert.deepEqual(rows.map(({ status }) => status), ["ok", "ok", "ok", "ok", "toTaste", "empty"]);
  assert.equal(rows[3].isUneven, true);
  assert.equal(weight, 2600);
  assert.equal(portionWeight, 100);
  assert.equal(missing, 0);
});

test("by ingredient: different units of the same kind work, others don't", () => {
  const limit = { id: "a", quantity: "1.3", unit: "kg" };
  const result = calculateRecipe(recipe({ mode: "ingredient", limit }));
  assert.equal(result.factor, 3.25);
  assert.equal(result.portions, 13);
  const wrong = recipe({ mode: "ingredient", limit: { ...limit, unit: "l" } });
  assert.equal(calculateRecipe(wrong).factor, null);
});

test("by pan: the area decides, also with more pans", () => {
  const pans = (from, to) => calculateRecipe(recipe({ mode: "pan", panFrom: from, panTo: to })).factor;
  const round = (a, count = "1") => ({ shape: "round", a, b: "", count });
  assert.equal(pans(round("20"), round("40")), 4);
  assert.equal(pans(round("24"), round("24", "3")).toFixed(6), "3.000000");
  assert.equal(
    pans({ shape: "rect", a: "30", b: "40", count: "1" }, { shape: "t6040", a: "", b: "", count: "1" }),
    2
  );
  assert.equal(pans(round(""), round("24")), null);
});

test("empty and wrong fields never break the calculation", () => {
  assert.equal(calculateRecipe(createRecipe()).factor, null);
  assert.equal(calculateRecipe(recipe({ portions: "0" })).factor, null);
  assert.equal(calculateRecipe(recipe({ wanted: "." })).factor, null);
  const half = recipe({ ingredients: [createItem({ name: "Farina" })] });
  assert.equal(calculateRecipe(half).missing, 1);
  assert.equal(cleanRecipe(null).ingredients.length, 3);
  assert.equal(cleanRecipe({ ingredients: [{ quantity: "abc", unit: "x" }] }).ingredients[0].unit, "g");
});

test("doses are rounded for a kitchen scale", () => {
  assert.equal(roundDose(312.625, "g"), 313);
  assert.equal(roundDose(12.345, "g"), 12.3);
  assert.equal(roundDose(1.234, "g"), 1.23);
  assert.equal(roundDose(12345, "g"), 12350);
  assert.equal(roundDose(2.666, "tbsp"), 2.7);
});

test("from the food cost and back: prices, waste and allergens stay", () => {
  const sheet = cleanSheet({
    name: "Prova", portions: "4", price: "13", vat: "10", allergens: ["milk"],
    ingredients: [{ name: "Carciofi", quantity: "400", unit: "g", price: "5", waste: "60" }],
  });
  const opened = { ...recipeFromSheet(sheet), wanted: "20" };
  opened.ingredients.push(createItem({ name: "Olio", quantity: "2", unit: "tbsp" }));
  opened.ingredients.push(createItem({ name: "Sale", unit: "toTaste" }));
  const result = calculateRecipe(cleanRecipe(opened));
  assert.equal(Math.round(result.rows[0].gross), 5000);
  const saved = recipeToSheet(opened, result, { name: "Prova (20)", toTaste: "Quanto basta" });
  assert.equal(saved.portions, "20");
  assert.equal(saved.price, "13");
  assert.deepEqual(saved.allergens, ["milk"]);
  assert.deepEqual(
    saved.ingredients.map(({ name, quantity, unit, waste }) => [name, quantity, unit, waste]),
    [["Carciofi", "2", "kg", "60"], ["Olio", "150", "ml", ""]]
  );
  assert.equal(saved.method, "Quanto basta: Sale.");
});

test("a pasted recipe is read line by line", () => {
  const read = (line) => {
    const [item] = parseRecipe(line);
    return [item.name, item.quantity, item.unit];
  };
  assert.deepEqual(read("400 g di spaghetti"), ["Spaghetti", "400", "g"]);
  assert.deepEqual(read("- 1,5 kg farina 00"), ["Farina 00", "1.5", "kg"]);
  assert.deepEqual(read("Guanciale: 160 g"), ["Guanciale", "160", "g"]);
  assert.deepEqual(read("2 uova"), ["Uova", "2", "piece"]);
  assert.deepEqual(read("Uova 2"), ["Uova", "2", "piece"]);
  assert.deepEqual(read("1/2 litro d'acqua"), ["Acqua", "0.5", "l"]);
  assert.deepEqual(read("1 ½ cucchiai di olio"), ["Olio", "1.5", "tbsp"]);
  assert.deepEqual(read("2 dl latte"), ["Latte", "200", "ml"]);
  assert.deepEqual(read("3 etti di prosciutto"), ["Prosciutto", "300", "g"]);
  assert.deepEqual(read("1.500 g di patate"), ["Patate", "1500", "g"]);
  assert.deepEqual(read("Sale q.b."), ["Sale", "", "toTaste"]);
  assert.deepEqual(read("pepe quanto basta"), ["Pepe", "", "toTaste"]);
  assert.deepEqual(read("1 limone"), ["Limone", "1", "piece"]);
  assert.deepEqual(read("4 gamberi"), ["Gamberi", "4", "piece"]);
  // not sure: the quantity stays empty
  assert.deepEqual(read("2-3 spicchi d'aglio"), ["2-3 spicchi d'aglio", "", "g"]);
  assert.deepEqual(read("Prezzemolo"), ["Prezzemolo", "", "g"]);
  assert.equal(parseRecipe("Per la salsa:\n\n500 g pomodori\n").length, 1);
});
