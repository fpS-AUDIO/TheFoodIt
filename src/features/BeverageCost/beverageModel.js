// The rules of the beverage cost. Same sheet and same maths of the food cost:
// the difference is that drinks are bought by the bottle, keg or box, so every
// ingredient has the price and the content of its pack.
//
// Numbers typed by the user stay as text with the dot, like in the food cost.
import {
  FULL_BACKUP_TYPE,
  calculateSheet,
  cleanSheet,
  createId,
  createSheet,
  isSheetEmpty,
  numberText,
  text,
  toNumber,
} from "../FoodCost/foodCostModel.js";

export const units = ["cl", "ml", "l", "g", "kg", "piece"];

// kind of measure and size in ml, g or pieces
const sizes = {
  ml: ["volume", 1],
  cl: ["volume", 10],
  l: ["volume", 1000],
  g: ["weight", 1],
  kg: ["weight", 1000],
  piece: ["piece", 1],
};
const baseUnits = { volume: "ml", weight: "g", piece: "piece" };

// what is written in an empty row: the most common pack of its kind
const usualPacks = {
  volume: { packSize: "70", packUnit: "cl" },
  weight: { packSize: "1", packUnit: "kg" },
  piece: { packSize: "1", packUnit: "piece" },
};

export const getKind = (unit) => sizes[unit][0];
export const getPackUnits = (unit) =>
  units.filter((item) => getKind(item) === getKind(unit));

export function createItem(values = {}) {
  return {
    id: createId(),
    name: "",
    quantity: "",
    unit: "cl",
    packPrice: "",
    ...usualPacks.volume,
    waste: "",
    ...values,
  };
}

// Changing from cl to g the bottle becomes a box: the pack follows the dose
export function changeUnit(item, unit) {
  const pack = getKind(unit) === getKind(item.unit) ? {} : usualPacks[getKind(unit)];
  return { ...item, unit, ...pack };
}

export function createDrink(values = {}) {
  return createSheet({
    portions: "1",
    target: "20",
    ingredients: [createItem(), createItem()],
    ...values,
  });
}

export function isDrinkEmpty(sheet) {
  return isSheetEmpty({
    ...sheet,
    // 1 is already written in every new sheet
    portions: sheet.portions === "1" ? "" : sheet.portions,
    ingredients: sheet.ingredients.map(toFoodItem),
  });
}

// ----- CALCULATION -----

// The same ingredient as the food cost wants it: ml or g and price per litre or kilo
function toFoodItem(item) {
  const [kind, size] = sizes[item.unit];
  const quantity = toNumber(item.quantity);
  const packPrice = toNumber(item.packPrice);
  const packSize = toNumber(item.packSize);
  const content = packSize > 0 ? packSize * sizes[item.packUnit][1] : null;
  const isUsable =
    packPrice !== null && content !== null && getKind(item.packUnit) === kind;
  return {
    id: item.id,
    name: item.name,
    waste: item.waste,
    unit: baseUnits[kind],
    quantity: quantity === null ? item.quantity : String(quantity * size),
    price: isUsable ? String((packPrice / content) * (kind === "piece" ? 1 : 1000)) : "",
  };
}

function findMissing(item, missing) {
  return missing.flatMap((field) => {
    if (field !== "price") return field;
    const hasPrice = toNumber(item.packPrice) !== null;
    const hasSize = toNumber(item.packSize) > 0;
    return [!hasPrice && "packPrice", !hasSize && "packSize"].filter(Boolean);
  });
}

export function calculateDrink(sheet) {
  const result = calculateSheet({
    ...sheet,
    ingredients: sheet.ingredients.map(toFoodItem),
  });
  const rows = result.rows.map((row, index) => {
    const item = sheet.ingredients[index];
    // the price of a pack alone is not an empty row
    if (row.status === "empty" && toNumber(item.packPrice) !== null)
      return { id: row.id, status: "incomplete", missing: ["quantity"] };
    if (row.status !== "ok") return { ...row, missing: findMissing(item, row.missing) };
    const content = toNumber(item.packSize) * sizes[item.packUnit][1];
    // how many drinks come from one bottle, after what gets lost
    const drinks = result.portions
      ? (content * (1 - row.waste / 100)) / (row.net / result.portions)
      : null;
    return { ...row, drinks: drinks === null ? null : Math.floor(drinks + 1e-9) };
  });
  return {
    ...result,
    rows,
    incomplete: rows.filter(({ status }) => status === "incomplete").length,
  };
}

// ----- SAVED AND IMPORTED DATA -----

function cleanItem(item) {
  const unit = units.includes(item.unit) ? item.unit : "cl";
  const isPackRight = units.includes(item.packUnit) && getKind(item.packUnit) === getKind(unit);
  return createItem({
    name: text(item.name, 80),
    quantity: numberText(item.quantity),
    unit,
    packPrice: numberText(item.packPrice),
    waste: numberText(item.waste),
    ...(isPackRight
      ? { packSize: numberText(item.packSize), packUnit: item.packUnit }
      : usualPacks[getKind(unit)]),
  });
}

export const cleanDrink = (data) => cleanSheet(data, cleanItem);

export const BEVERAGE_BACKUP_TYPE = "thefoodit-beverage-cost";

// Reads the backup of this page and the one of the settings, where the drinks
// are next to the dishes. null = another file.
export function readDrinksBackup(fileText) {
  try {
    const data = JSON.parse(fileText);
    if (data?.type === FULL_BACKUP_TYPE && !data.drinks) return [];
    const drinks = { [BEVERAGE_BACKUP_TYPE]: data?.sheets, [FULL_BACKUP_TYPE]: data?.drinks }[
      data?.type
    ];
    return Array.isArray(drinks) ? drinks.map(cleanDrink).filter(Boolean) : null;
  } catch {
    return null;
  }
}

