// The rules of the recipe scaler: no interface here, only data and maths,
// so everything can be checked with "npm test" (scalerModel.test.js).
//
// Like in the food cost, numbers typed by the user stay as text with the dot.
import { cleanSheet, createId, createSheet } from "../FoodCost/foodCostModel.js";

// "toTaste" = quanto basta: it has no quantity
export const units = ["g", "kg", "ml", "l", "piece", "tbsp", "tsp", "toTaste"];
export const modes = ["portions", "pan", "ingredient"];

// Sides in cm. The sizes of the professional pans are the outer ones.
export const panSizes = {
  gn11: [53, 32.5],
  gn12: [32.5, 26.5],
  gn21: [65, 53],
  t6040: [60, 40],
};
export const panShapes = ["round", "rect", ...Object.keys(panSizes)];

const baseUnits = { g: ["g", 1], kg: ["g", 1000], ml: ["ml", 1], l: ["ml", 1000] };

// 1 cucchiaio = 15 ml, 1 cucchiaino = 5 ml: only to copy them in the food cost
const spoons = { tbsp: 15, tsp: 5 };

export function toBase(unit) {
  const [base, factor] = baseUnits[unit] ?? [unit, 1];
  return { base, factor };
}

// null = empty, not a number or not positive
function toPositive(text) {
  const value = Number(text);
  return String(text ?? "").trim() !== "" && Number.isFinite(value) && value > 0
    ? value
    : null;
}

export function createItem(values = {}) {
  return {
    id: createId(), name: "", quantity: "", unit: "g", fixed: false, price: "", waste: "",
    ...values,
  };
}

const createPan = () => ({ shape: "round", a: "", b: "", count: "1" });

export function createRecipe(values = {}) {
  return {
    name: "",
    portions: "",
    ingredients: [createItem(), createItem(), createItem()],
    mode: "portions",
    wanted: "",
    panFrom: createPan(),
    panTo: createPan(),
    limit: { id: "", quantity: "", unit: "g" },
    // what the food cost sheet had besides the ingredients, to give it back
    sheet: null,
    ...values,
  };
}

export function isRecipeEmpty(recipe) {
  return (
    !recipe.name.trim() &&
    !recipe.portions &&
    recipe.ingredients.every((item) => !item.name.trim() && !item.quantity)
  );
}

// ----- CALCULATION -----

function panArea({ shape, a, b, count }) {
  const pieces = toPositive(count);
  if (pieces === null) return null;
  if (panSizes[shape]) return panSizes[shape][0] * panSizes[shape][1] * pieces;
  const first = toPositive(a);
  if (first === null) return null;
  if (shape === "round") return Math.PI * (first / 2) ** 2 * pieces;
  const second = toPositive(b);
  return second === null ? null : first * second * pieces;
}

// How many times the recipe has to be made, or null when something is missing
function getFactor(recipe) {
  if (recipe.mode === "pan") {
    const from = panArea(recipe.panFrom);
    const to = panArea(recipe.panTo);
    return from && to ? to / from : null;
  }
  if (recipe.mode === "ingredient") {
    const item = recipe.ingredients.find(({ id }) => id === recipe.limit.id);
    const needed = item && toPositive(item.quantity);
    const available = toPositive(recipe.limit.quantity);
    if (!needed || !available) return null;
    const from = toBase(item.unit);
    const to = toBase(recipe.limit.unit);
    if (from.base !== to.base) return null;
    return (available * to.factor) / (needed * from.factor);
  }
  const portions = toPositive(recipe.portions);
  const wanted = toPositive(recipe.wanted);
  return portions && wanted ? wanted / portions : null;
}

function scaleItem(item, factor) {
  const quantity = toPositive(item.quantity);
  const hasName = Boolean(item.name.trim());
  if (item.unit === "toTaste")
    return { id: item.id, status: hasName ? "toTaste" : "empty" };
  if (quantity === null)
    return { id: item.id, status: hasName || item.quantity ? "missing" : "empty" };

  const { base, factor: size } = toBase(item.unit);
  const original = quantity * size;
  const scaled = factor === null ? null : original * (item.fixed ? 1 : factor);
  const waste = toPositive(item.waste) ?? 0;
  return {
    id: item.id,
    status: "ok",
    base,
    original,
    scaled,
    // what has to be bought, when the food cost sheet had the waste
    gross: scaled !== null && waste > 0 && waste < 100 ? scaled / (1 - waste / 100) : null,
    isUneven: base === "piece" && scaled !== null && Math.abs(scaled - Math.round(scaled)) > 0.01,
  };
}

export function calculateRecipe(recipe) {
  const factor = getFactor(recipe);
  const rows = recipe.ingredients.map((item) => scaleItem(item, factor));
  const complete = rows.filter(({ status }) => status === "ok");
  const portions = toPositive(recipe.portions);
  const newPortions =
    factor === null
      ? null
      : recipe.mode === "portions"
        ? toPositive(recipe.wanted)
        : portions && portions * factor;
  const weighed = complete.filter(({ base }) => base === "g");
  const weight =
    factor === null || weighed.length === 0
      ? null
      : weighed.reduce((sum, { scaled }) => sum + scaled, 0);

  return {
    factor,
    rows,
    count: complete.length,
    missing: rows.filter(({ status }) => status === "missing").length,
    portions: newPortions,
    weight, // only what is written in g or kg
    portionWeight: weight !== null && newPortions ? weight / newPortions : null,
    // beyond these limits a simple proportion is not enough
    isBigChange: factor !== null && (factor >= 2 || factor <= 0.5),
  };
}

// Decimals that make sense on a kitchen scale: 312,625 g is 313 g
export function roundDose(value, base) {
  if (base === "piece") return Number(value.toFixed(2));
  if (base === "tbsp" || base === "tsp") return Number(value.toFixed(1));
  if (value >= 10000) return Math.round(value / 10) * 10;
  if (value >= 100) return Math.round(value);
  return Number(value.toFixed(value >= 10 ? 1 : 2));
}

// ----- FROM AND TO THE FOOD COST -----

export function recipeFromSheet(sheet) {
  const { ingredients, name, portions, ...rest } = sheet;
  return createRecipe({
    name,
    portions,
    ingredients: ingredients.map(({ name, quantity, unit, price, waste }) =>
      createItem({ name, quantity, unit, price, waste })
    ),
    sheet: {
      price: rest.price,
      vat: rest.vat,
      target: rest.target,
      allergens: rest.allergens,
      method: rest.method,
    },
  });
}

// "labels" are the texts of the new sheet: { name, toTaste }
export function recipeToSheet(recipe, result, labels) {
  const ingredients = [];
  const toTaste = [];
  recipe.ingredients.forEach((item, index) => {
    const row = result.rows[index];
    if (row.status === "toTaste") toTaste.push(item.name.trim());
    if (row.status !== "ok") return;
    const spoon = spoons[row.base];
    const base = spoon ? "ml" : row.base;
    const value = row.scaled * (spoon ?? 1);
    const isBig = base !== "piece" && value >= 1000;
    ingredients.push({
      name: item.name,
      quantity: String(Number((isBig ? value / 1000 : value).toFixed(3))),
      unit: isBig ? (base === "g" ? "kg" : "l") : base,
      price: item.price,
      waste: item.waste,
    });
  });
  const method = [
    recipe.sheet?.method,
    toTaste.length ? `${labels.toTaste}: ${toTaste.join(", ")}.` : "",
  ];
  return cleanSheet({
    ...createSheet(),
    ...recipe.sheet,
    name: labels.name,
    portions: result.portions ? String(Number(result.portions.toFixed(2))) : "",
    ingredients,
    method: method.filter(Boolean).join("\n\n"),
    updatedAt: Date.now(),
  });
}

// ----- SAVED DATA -----

const text = (value, max) => (typeof value === "string" ? value.slice(0, max) : "");
const number = (value) =>
  /^\d{0,9}(\.\d{0,6})?$/.test(String(value ?? "")) ? String(value ?? "") : "";

function cleanPan(pan) {
  return {
    shape: panShapes.includes(pan?.shape) ? pan.shape : "round",
    a: number(pan?.a),
    b: number(pan?.b),
    count: number(pan?.count ?? "1"),
  };
}

// Makes safe what was saved in the browser, or gives an empty recipe
export function cleanRecipe(data) {
  if (!data || typeof data !== "object" || !Array.isArray(data.ingredients))
    return createRecipe();
  const ingredients = data.ingredients
    .filter((item) => item && typeof item === "object")
    .slice(0, 200)
    .map((item) =>
      createItem({
        id: text(item.id, 64) || createId(),
        name: text(item.name, 80),
        quantity: number(item.quantity),
        unit: units.includes(item.unit) ? item.unit : "g",
        fixed: item.fixed === true,
        price: number(item.price),
        waste: number(item.waste),
      })
    );
  const sheet = data.sheet && cleanSheet({ ...data.sheet, ingredients: [] });
  return createRecipe({
    name: text(data.name, 80),
    portions: number(data.portions),
    ingredients: ingredients.length ? ingredients : [createItem()],
    mode: modes.includes(data.mode) ? data.mode : "portions",
    wanted: number(data.wanted),
    panFrom: cleanPan(data.panFrom),
    panTo: cleanPan(data.panTo),
    limit: {
      id: text(data.limit?.id, 64),
      quantity: number(data.limit?.quantity),
      unit: units.includes(data.limit?.unit) ? data.limit.unit : "g",
    },
    sheet: sheet && {
      price: sheet.price,
      vat: sheet.vat,
      target: sheet.target,
      allergens: sheet.allergens,
      method: sheet.method,
    },
  });
}
