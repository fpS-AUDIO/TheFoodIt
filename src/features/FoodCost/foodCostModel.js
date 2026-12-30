// The rules of the food cost sheet: no interface here, only data and maths,
// so everything can be checked with "npm test" (foodCostModel.test.js).
//
// Numbers typed by the user stay as text with the dot ("12.50") until the
// calculation, so an empty or half-written field never breaks the page.

export const units = ["g", "kg", "ml", "l", "piece"];

// The 14 allergens of Annex II, Regulation (EU) 1169/2011.
// These codes are saved in the sheets: never change them.
export const allergenCodes = [
  "gluten",
  "crustaceans",
  "eggs",
  "fish",
  "peanuts",
  "soy",
  "milk",
  "nuts",
  "celery",
  "mustard",
  "sesame",
  "sulphites",
  "lupin",
  "molluscs",
];

export function createId() {
  // randomUUID exists only on https and localhost
  return (
    globalThis.crypto?.randomUUID?.() ??
    `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`
  );
}

export function createIngredient(values = {}) {
  return { id: createId(), name: "", quantity: "", unit: "g", price: "", waste: "", ...values };
}

export function createSheet(values = {}) {
  return {
    id: createId(),
    updatedAt: 0,
    name: "",
    portions: "",
    price: "",
    vat: "",
    target: "30",
    ingredients: [createIngredient(), createIngredient(), createIngredient()],
    allergens: [],
    method: "",
    ...values,
  };
}

// ----- CALCULATION -----

// null = empty or not a number
export function toNumber(text) {
  const value = String(text ?? "").trim();
  if (value === "" || !Number.isFinite(Number(value))) return null;
  return Number(value);
}

export function priceUnit(unit) {
  if (unit === "g" || unit === "kg") return "KG";
  if (unit === "ml" || unit === "l") return "L";
  return "piece";
}

function calculateIngredient(ingredient) {
  const quantity = toNumber(ingredient.quantity);
  const price = toNumber(ingredient.price);
  const waste = toNumber(ingredient.waste) ?? 0;

  const isEmpty =
    !ingredient.name.trim() && quantity === null && price === null && !toNumber(ingredient.waste);
  if (isEmpty) return { id: ingredient.id, status: "empty", missing: [] };

  // price 0 is right for what costs nothing (e.g. water), quantity 0 is not
  const missing = [];
  if (quantity === null || quantity <= 0) missing.push("quantity");
  if (price === null || price < 0) missing.push("price");
  if (waste < 0 || waste >= 100) missing.push("waste");
  if (missing.length) return { id: ingredient.id, status: "incomplete", missing };

  const isBig = ingredient.unit === "kg" || ingredient.unit === "l";
  const isPiece = ingredient.unit === "piece";
  // net = what goes in the recipe, gross = what has to be bought
  const net = isBig ? quantity * 1000 : quantity;
  const gross = net / (1 - waste / 100);

  return {
    id: ingredient.id,
    status: "ok",
    missing,
    baseUnit: isPiece ? "piece" : priceUnit(ingredient.unit) === "KG" ? "g" : "ml",
    net,
    gross,
    waste,
    cost: (gross * price) / (isPiece ? 1 : 1000),
  };
}

export function calculateSheet(sheet) {
  const rows = sheet.ingredients.map(calculateIngredient);
  const complete = rows.filter((row) => row.status === "ok");
  const incomplete = rows.filter((row) => row.status === "incomplete").length;
  const totalCost = complete.reduce((sum, row) => sum + row.cost, 0);
  rows.forEach((row) => {
    if (row.status === "ok") row.share = totalCost > 0 ? (row.cost / totalCost) * 100 : 0;
  });

  const portions = toNumber(sheet.portions);
  const price = toNumber(sheet.price);
  const vat = toNumber(sheet.vat) ?? 0;
  const target = toNumber(sheet.target);

  const hasCost = complete.length > 0 && portions > 0;
  const portionCost = hasCost ? totalCost / portions : null;
  const netPrice = price > 0 && vat < 100 ? price / (1 + vat / 100) : null;
  const hasFoodCost = portionCost !== null && netPrice !== null;
  const foodCost = hasFoodCost ? (portionCost / netPrice) * 100 : null;
  const hasTarget = target > 0 && target <= 100;

  return {
    rows,
    count: complete.length,
    incomplete,
    portions: portions > 0 ? portions : null,
    totalCost,
    portionCost,
    price: price > 0 ? price : null,
    vat,
    netPrice,
    foodCost,
    margin: hasFoodCost ? netPrice - portionCost : null,
    target: hasTarget ? target : null,
    // the price that reaches the target, with VAT when the price includes it
    suggestedPrice:
      portionCost > 0 && hasTarget && vat < 100
        ? (portionCost / (target / 100)) * (1 + vat / 100)
        : null,
    difference: hasFoodCost && hasTarget ? foodCost - target : null,
  };
}

export function isSheetEmpty(sheet) {
  return (
    !sheet.name.trim() &&
    !sheet.method.trim() &&
    !sheet.price &&
    !sheet.portions &&
    sheet.allergens.length === 0 &&
    calculateSheet(sheet).rows.every((row) => row.status === "empty")
  );
}

// Puts an ingredient that comes from another tool in the first empty row, or at the end
export function addIngredient(sheet, values) {
  const added = createIngredient(values);
  const { rows } = calculateSheet(sheet);
  const index = rows.findIndex(({ status }) => status === "empty");
  const ingredients = [...sheet.ingredients];
  if (index === -1) ingredients.push(added);
  else ingredients[index] = added;
  return { ...sheet, ingredients };
}

// ----- SAVED AND IMPORTED DATA -----

export const text = (value, max) => (typeof value === "string" ? value.slice(0, max) : "");

export function numberText(value) {
  const cleaned = String(value ?? "").trim().replace(",", ".");
  return /^\d{0,9}(\.\d{0,6})?$/.test(cleaned) ? cleaned : "";
}

function cleanIngredient(item) {
  return createIngredient({
    name: text(item.name, 80),
    quantity: numberText(item.quantity),
    unit: units.includes(item.unit) ? item.unit : "g",
    price: numberText(item.price),
    waste: numberText(item.waste),
  });
}

// Turns any object (a backup may be old, damaged or edited by hand) into a
// sheet that is safe to use, or null when it isn't a sheet. The drinks have
// other ingredients, so they pass their own function to clean them.
export function cleanSheet(data, cleanItem = cleanIngredient) {
  if (!data || typeof data !== "object" || !Array.isArray(data.ingredients)) return null;

  const ingredients = data.ingredients
    .filter((item) => item && typeof item === "object")
    .slice(0, 200)
    .map((item) => cleanItem(item));

  return createSheet({
    id: text(data.id, 64) || createId(),
    updatedAt: Number.isFinite(data.updatedAt) ? data.updatedAt : 0,
    name: text(data.name, 80),
    portions: numberText(data.portions),
    price: numberText(data.price),
    vat: numberText(data.vat),
    target: numberText(data.target),
    ingredients: ingredients.length ? ingredients : [cleanItem({})],
    allergens: Array.isArray(data.allergens)
      ? allergenCodes.filter((code) => data.allergens.includes(code))
      : [],
    method: text(data.method, 5000),
  });
}

// The old version of the page saved only the last result, in another shape
export function convertOldCalculation(old) {
  if (!old || typeof old !== "object" || !Array.isArray(old.ingredients)) return null;
  return cleanSheet({
    name: old.dishName,
    portions: old.numberInitialServings,
    price: old.sellingPrice,
    target: "30",
    updatedAt: Date.now(),
    ingredients: old.ingredients.map((item) => ({
      name: item?.name,
      quantity: item?.originalValue,
      unit: item?.originalUnit,
      price: item?.price,
    })),
  });
}

export const BACKUP_TYPE = "thefoodit-food-cost";
// the one of the settings page, with the preferences too: the sheets are the same
export const FULL_BACKUP_TYPE = "thefoodit-backup";

export function createBackup(sheets, type = BACKUP_TYPE) {
  return JSON.stringify(
    { type, version: 1, exportedAt: new Date().toISOString(), sheets },
    null,
    2
  );
}

// Returns the good sheets of a backup file, or null when the file is not a backup
export function readBackup(fileText) {
  try {
    const data = JSON.parse(fileText);
    if (![BACKUP_TYPE, FULL_BACKUP_TYPE].includes(data?.type) || !Array.isArray(data.sheets)) return null;
    return data.sheets.map((sheet) => cleanSheet(sheet)).filter(Boolean);
  } catch {
    return null;
  }
}

// Nothing gets lost: when a sheet is in both lists the most recent one stays
export function mergeSheets(current, imported) {
  const byId = new Map(current.map((sheet) => [sheet.id, sheet]));
  let changed = 0;
  imported.forEach((sheet) => {
    const existing = byId.get(sheet.id);
    if (existing && existing.updatedAt >= sheet.updatedAt) return;
    byId.set(sheet.id, sheet);
    changed += 1;
  });
  return { sheets: [...byId.values()], changed };
}
