import { getStorageItem, removeStorageItem, setStorageItem } from "../../store/storageHelpers";
import { cleanSheet, convertOldCalculation, mergeSheets } from "./foodCostModel";

const KEY = "TheFoodItFoodCostSheets";
const OLD_KEY = "TheFoodItLastFoodCostCalc";

// The list is read again before every change, so two open tabs
// don't delete each other's sheets
export function readSheets() {
  const saved = getStorageItem(KEY);
  const sheets = Array.isArray(saved?.sheets) ? saved.sheets.map(cleanSheet).filter(Boolean) : [];
  return sheets.sort((a, b) => b.updatedAt - a.updatedAt);
}

function writeSheets(sheets, dispatch) {
  setStorageItem(KEY, { version: 1, sheets }, dispatch);
  return readSheets();
}

export function saveSheet(sheet, dispatch) {
  const others = readSheets().filter((item) => item.id !== sheet.id);
  return writeSheets([sheet, ...others], dispatch);
}

export function deleteSheet(id, dispatch) {
  return writeSheets(readSheets().filter((item) => item.id !== id), dispatch);
}

export function deleteAllSheets() {
  removeStorageItem(KEY);
}

export function importSheets(imported, dispatch) {
  const { sheets, changed } = mergeSheets(readSheets(), imported);
  return { sheets: writeSheets(sheets, dispatch), changed };
}

// Moves the last calculation of the old version of the page into the list
export function moveOldCalculation(dispatch) {
  const old = convertOldCalculation(getStorageItem(OLD_KEY));
  if (!old) return;
  if (saveSheet(old, dispatch).some((item) => item.id === old.id)) removeStorageItem(OLD_KEY);
}
