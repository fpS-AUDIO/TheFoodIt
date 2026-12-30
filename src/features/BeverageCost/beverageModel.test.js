import test from "node:test";
import assert from "node:assert/strict";
import { createBackup, readBackup } from "../FoodCost/foodCostModel.js";
import {
  BEVERAGE_BACKUP_TYPE,
  calculateDrink,
  changeUnit,
  cleanDrink,
  createDrink,
  createItem,
  isDrinkEmpty,
  readDrinksBackup,
} from "./beverageModel.js";

const near = (value, expected) =>
  assert.ok(Math.abs(value - expected) < 1e-9, `${value} is not ${expected}`);
const drink = (ingredients, values = {}) =>
  createDrink({ price: "8", ingredients: ingredients.map(createItem), ...values });

test("a cocktail: every bottle counts for its dose", () => {
  const result = calculateDrink(
    drink([
      { name: "Gin", quantity: "4", packPrice: "14", packSize: "70" },
      { name: "Tonica", quantity: "1", unit: "piece", packPrice: "12", packSize: "24", packUnit: "piece" },
    ])
  );
  near(result.totalCost, 0.8 + 0.5);
  near(result.foodCost, (1.3 / 8) * 100);
  assert.deepEqual(result.rows.map(({ drinks }) => drinks), [17, 24]);
  assert.equal(result.incomplete, 0);
});

test("wine, beer and coffee follow the same rule", () => {
  const cost = (item) => calculateDrink(drink([item])).totalCost;
  near(cost({ quantity: "125", unit: "ml", packPrice: "9", packSize: "0.75", packUnit: "l" }), 1.5);
  // a keg with 10% lost: 0.4 l need 0.444 l
  near(cost({ quantity: "0.4", unit: "l", packPrice: "90", packSize: "30", packUnit: "l", waste: "10" }), (0.4 / 0.9) * 3);
  near(cost({ quantity: "7", unit: "g", packPrice: "20", packSize: "1", packUnit: "kg" }), 0.14);
});

test("what gets lost makes fewer drinks, a batch makes more", () => {
  const item = { quantity: "4", packPrice: "14", packSize: "70", waste: "10" };
  assert.equal(calculateDrink(drink([item])).rows[0].drinks, 15);
  const batch = calculateDrink(drink([{ ...item, quantity: "40", waste: "" }], { portions: "10" }));
  assert.equal(batch.rows[0].drinks, 17);
  near(batch.portionCost, 0.8);
});

test("VAT and target work like in the food cost", () => {
  const result = calculateDrink(
    drink([{ quantity: "5", packPrice: "14" }], { price: "11", vat: "10", target: "20" })
  );
  near(result.netPrice, 10);
  near(result.foodCost, 10);
  near(result.suggestedPrice, 5.5);
});

test("empty and wrong fields never break the calculation", () => {
  const missing = (item) => calculateDrink(drink([item])).rows[0];
  assert.equal(missing({}).status, "empty");
  assert.deepEqual(missing({ name: "Gin" }).missing, ["quantity", "packPrice"]);
  assert.deepEqual(missing({ quantity: "4", packPrice: "10", packSize: "" }).missing, ["packSize"]);
  assert.deepEqual(missing({ quantity: "4", packPrice: "10", packSize: "0" }).missing, ["packSize"]);
  assert.deepEqual(missing({ packPrice: "10" }).missing, ["quantity"]);
  assert.deepEqual(missing({ quantity: "4", packPrice: "10", waste: "100" }).missing, ["waste"]);
  assert.equal(calculateDrink(drink([{ quantity: ".", packPrice: "10" }])).incomplete, 1);
  assert.equal(calculateDrink(drink([{ quantity: "4", packPrice: "10" }], { portions: "" })).portionCost, null);
  assert.equal(isDrinkEmpty(createDrink()), true);
  assert.equal(isDrinkEmpty(drink([{ name: "Gin" }], { price: "" })), false);
});

test("the pack changes only when the kind of measure changes", () => {
  const bottle = createItem({ packSize: "100" });
  assert.equal(changeUnit(bottle, "ml").packSize, "100");
  const bag = changeUnit(bottle, "g");
  assert.deepEqual([bag.packSize, bag.packUnit], ["1", "kg"]);
});

test("saved data and backups are cleaned, and don't mix with the dishes", () => {
  const cleaned = cleanDrink({ ingredients: [{ name: "Gin", unit: "g", packUnit: "l", packPrice: "abc" }] });
  assert.deepEqual(
    [cleaned.ingredients[0].packUnit, cleaned.ingredients[0].packPrice], ["kg", ""]
  );
  assert.equal(cleanDrink({}), null);
  assert.equal(cleanDrink({ ingredients: [] }).ingredients[0].packSize, "70");

  const file = createBackup([drink([{ name: "Gin", packPrice: "14" }])], BEVERAGE_BACKUP_TYPE);
  assert.equal(readDrinksBackup(file)[0].ingredients[0].packPrice, "14");
  assert.equal(readBackup(file), null);
  assert.equal(readDrinksBackup(createBackup([])), null);
  assert.equal(readDrinksBackup("ciao"), null);
});
