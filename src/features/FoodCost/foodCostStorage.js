import { getStorageItem, removeStorageItem } from "../../store/storageHelpers";
import { createSheetStorage } from "../CostTool/sheetStorage";
import { cleanSheet, convertOldCalculation } from "./foodCostModel";

const OLD_KEY = "TheFoodItLastFoodCostCalc";

export const foodCostStorage = createSheetStorage("TheFoodItFoodCostSheets", cleanSheet);

// Moves the last calculation of the old version of the page into the list
export function moveOldCalculation(dispatch) {
  const old = convertOldCalculation(getStorageItem(OLD_KEY));
  if (!old) return;
  if (foodCostStorage.save(old, dispatch).some(({ id }) => id === old.id))
    removeStorageItem(OLD_KEY);
}
