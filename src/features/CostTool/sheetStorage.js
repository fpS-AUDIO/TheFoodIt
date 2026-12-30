import { getStorageItem, removeStorageItem, setStorageItem } from "../../store/storageHelpers";
import { mergeSheets } from "../FoodCost/foodCostModel";

// The archive of a cost tool in the browser. The list is read again before
// every change, so two open tabs don't delete each other's sheets.
export function createSheetStorage(key, cleanSheet) {
  function read() {
    const saved = getStorageItem(key);
    const sheets = Array.isArray(saved?.sheets) ? saved.sheets : [];
    return sheets
      .map((sheet) => cleanSheet(sheet))
      .filter(Boolean)
      .sort((a, b) => b.updatedAt - a.updatedAt);
  }

  function write(sheets, dispatch) {
    setStorageItem(key, { version: 1, sheets }, dispatch);
    return read();
  }

  return {
    read,
    save: (sheet, dispatch) =>
      write([sheet, ...read().filter(({ id }) => id !== sheet.id)], dispatch),
    remove: (id, dispatch) =>
      write(read().filter((sheet) => sheet.id !== id), dispatch),
    removeAll: () => removeStorageItem(key),
    add(imported, dispatch) {
      const { sheets, changed } = mergeSheets(read(), imported);
      return { sheets: write(sheets, dispatch), changed };
    },
  };
}
