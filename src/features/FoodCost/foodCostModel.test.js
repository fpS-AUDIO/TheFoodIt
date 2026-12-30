import test from "node:test";
import assert from "node:assert/strict";
import {
  allergenCodes,
  calculateSheet,
  cleanSheet,
  addIngredient,
  convertOldCalculation,
  createBackup,
  createIngredient,
  createSheet,
  isSheetEmpty,
  mergeSheets,
  readBackup,
} from "./foodCostModel.js";

const near = (value, expected, delta = 0.005) =>
  assert.ok(Math.abs(value - expected) <= delta, `${value} is not ${expected}`);

const sheet = (ingredients, values) =>
  createSheet({ portions: "4", ...values, ingredients: ingredients.map(createIngredient) });

const pasta = { name: "Spaghetti", quantity: "400", unit: "g", price: "1.80" };
const guanciale = { name: "Guanciale", quantity: "0.150", unit: "kg", price: "16.50" };

test("same result as the old calculator", () => {
  const r = calculateSheet(sheet([pasta, guanciale], { price: "12.50" }));
  near(r.portionCost, 0.79875, 1e-9);
  near(r.foodCost, 6.39);
  near(r.margin, 11.70);
});

test("litres, millilitres and pieces", () => {
  const r = calculateSheet(
    sheet([
      { quantity: "600", unit: "ml", price: "6" },
      { quantity: "0.5", unit: "l", price: "2" },
      { quantity: "8", unit: "piece", price: "0.25" },
    ])
  );
  near(r.totalCost, 3.6 + 1 + 2, 1e-9);
});

test("waste: 1 kg clean with 60% waste means buying 2.5 kg", () => {
  const r = calculateSheet(sheet([{ quantity: "1", unit: "kg", price: "4", waste: "60" }]));
  near(r.rows[0].gross, 2500, 1e-6);
  near(r.totalCost, 10, 1e-9);
});

test("VAT is taken off the price and put back in the suggested price", () => {
  const r = calculateSheet(
    sheet([{ quantity: "1", unit: "piece", price: "12" }], { price: "11", vat: "10", target: "30" })
  );
  near(r.netPrice, 10, 1e-9);
  near(r.foodCost, 30, 1e-9);
  near(r.suggestedPrice, 11, 1e-9);
  near(r.difference, 0, 1e-9);
});

test("empty, half-written and wrong fields never break the maths", () => {
  const r = calculateSheet(
    sheet(
      [pasta, {}, { name: "Uova" }, { quantity: ".", price: "." }, { ...pasta, waste: "100" }, { ...pasta, quantity: "0" }],
      { portions: ".", price: "", vat: ".", target: "" }
    )
  );
  assert.equal(r.count, 1);
  assert.equal(r.incomplete, 3 + 0);
  for (const key of ["portionCost", "foodCost", "margin", "suggestedPrice", "difference"])
    assert.equal(r[key], null);
  assert.equal(calculateSheet(sheet([pasta], { portions: "0" })).portionCost, null);
});

test("something free is allowed and doesn't suggest a price of zero", () => {
  const r = calculateSheet(sheet([{ name: "Acqua", quantity: "1", unit: "l", price: "0" }], { price: "5" }));
  assert.equal(r.count, 1);
  assert.equal(r.foodCost, 0);
  assert.equal(r.suggestedPrice, null);
});

test("the last calculation of the old version is kept", () => {
  const s = convertOldCalculation({
    dishName: "Prova",
    sellingPrice: 12.5,
    numberInitialServings: 4,
    ingredients: [
      { name: "Spaghetti", originalValue: 400, originalUnit: "g", price: 1.8 },
      { name: "Guanciale", originalValue: 0.15, originalUnit: "kg", price: 16.5 },
    ],
  });
  assert.equal(s.name, "Prova");
  near(calculateSheet(s).foodCost, 6.39);
  assert.equal(convertOldCalculation(null), null);
});

test("backup: what goes out comes back", () => {
  const s = sheet([pasta], { name: "Prova", allergens: ["gluten"], method: "Cuoci.", updatedAt: 5 });
  const [back] = readBackup(createBackup([s]));
  assert.equal(back.id, s.id);
  assert.deepEqual(back.allergens, ["gluten"]);
  assert.equal(back.method, "Cuoci.");
  near(calculateSheet(back).totalCost, 0.72, 1e-9);
});

test("wrong or damaged files are refused or cleaned", () => {
  for (const file of ["", "ciao", "null", "[]", "{}", '{"type":"altro","sheets":[]}'])
    assert.equal(readBackup(file), null);
  const s = cleanSheet({
    name: 5,
    price: "<b>",
    vat: -3,
    allergens: ["gluten", "xxx"],
    ingredients: [null, { name: {}, unit: "ton", quantity: "1e9", price: "3,5" }],
  });
  assert.equal(s.name, "");
  assert.equal(s.price, "");
  assert.equal(s.vat, "");
  assert.deepEqual(s.allergens, ["gluten"]);
  assert.equal(s.ingredients.length, 1);
  assert.equal(s.ingredients[0].unit, "g");
  assert.equal(s.ingredients[0].price, "3.5");
  assert.equal(cleanSheet("x"), null);
});

test("import keeps the most recent version", () => {
  const a = createSheet({ id: "a", name: "vecchia", updatedAt: 1 });
  const newer = createSheet({ id: "a", name: "nuova", updatedAt: 2 });
  const b = createSheet({ id: "b", updatedAt: 1 });
  assert.equal(mergeSheets([a], [newer, b]).sheets.length, 2);
  assert.equal(mergeSheets([a], [newer]).sheets[0].name, "nuova");
  assert.equal(mergeSheets([newer], [a]).changed, 0);
});

test("a new sheet is empty and the allergens are 14", () => {
  assert.ok(isSheetEmpty(createSheet()));
  assert.ok(!isSheetEmpty(createSheet({ name: "x" })));
  assert.equal(new Set(allergenCodes).size, 14);
});

test("an ingredient from another tool takes the first empty row, then goes at the end", () => {
  const values = { name: "Scamone", waste: "12.5", price: "18" };
  const first = addIngredient(createSheet(), values);
  assert.equal(first.ingredients.length, 3);
  assert.equal(first.ingredients[0].name, "Scamone");
  assert.equal(first.ingredients[0].waste, "12.5");

  const full = createSheet({ ingredients: [first.ingredients[0]] });
  const second = addIngredient(full, { name: "Petto" });
  assert.deepEqual(second.ingredients.map(({ name }) => name), ["Scamone", "Petto"]);
});
